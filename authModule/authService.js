const authRepo = require('./authRepository');
const bcrypt = require('bcrypt')
const authToken = require('./authToken')
const emailService = require('../emailService/emailService')

async function userRegistration(userDetails){
  let user = await authRepo.findUser(userDetails.email);
    if(user){
       const error = new Error("User already exist. Please login");
       error.statusCode = 409;
       throw error
    }
  const salt = await bcrypt.genSalt(10);
  const hashPassword = await bcrypt.hash(userDetails.password, salt);
   user = {
   fullName: userDetails.fullName,
   email: userDetails.email,
   hashPassword: hashPassword,
   consents: userDetails.consents
  }
   const newUser = await authRepo.saveUserInDB(user);
   return {id: newUser._id, fullName: newUser.fullName, email: newUser.email}
} 
//Login function
async function userLogin(credentails, sessionGate){
   const email = credentails.email.trim().toLowerCase()
   //we call our authRepository to fetch the user from dataBase
   const user = await authRepo.findUser(email);

   if(!user || !user.isActive){
      const error = new Error("Invalide email or password");
      error.statusCode = 401;
      throw error
   }
   const passwordMatch = await bcrypt.compare(credentails.password, user.hashPassword);
   if(!passwordMatch){
      const error = new Error("Invalid email or password");
      error.statusCode = 401;
      throw error
   }
  let prevSessionId;
  // we call createSession from session management module
  const newSession = await sessionGate.createSession(user._id);
  try{
   prevSessionId = await authRepo.UpdateUserSession(user._id, newSession);
  }catch(err){
    sessionGate.destroySession(newSession).catch(() => {});
    throw new Error(err);
  }
  if(prevSessionId && prevSessionId !== newSession){
    await sessionGate.destroySession(prevSessionId).catch(err => {
      console.error("previous Session cleanUp failed", err);
    })
  }
   return user
}
async function userLogOut(sessionID, sessionGate){
  const user = await authRepo.updateActiveSession(sessionID)
   if(!user) return;
   await sessionGate.destroySession(user.activeSessionId).catch(err => {
    console.log("Failed to clean up session", err);
   })
}  
async function SendPasswordResetLink(credentials){
   const email = credentials.email.trim().toLowerCase();
   let user = await authRepo.findUser(email);
   if(!user) return ;

   const token = authToken.generateToken();
   const hashedToken = authToken.hashToken(token);
   const tokenExpiresAt = new Date(Date.now() + 10 * 60 * 1000)

   await authRepo.updatePasswordToken(email,hashedToken, tokenExpiresAt)
   try{ await emailService.sendEmail({
      to: email,
      subject: 'password Reset',
      html: `<p> Click on the link to reset your password!  <strong>${token}</strong> </p>`
   })}catch(error){
      await authRepo.clearPasswordToken(hashedToken);
      throw error
   }
}
async function resetPassword(credentials, sessionGate){
   const hashToken = authToken.hashToken(credentials.token);

   const salt = await bcrypt.genSalt(10);
   const hashPassword = await bcrypt.hash(credentials.password, salt)

   const user = await authRepo.resetPassword(hashToken, hashPassword);
   if(!user){
      const error = new Error("Invalid token");
      error.statusCode = 409;
      throw error;
   }
  if(user.activeSessionId){
   await sessionGate.destroySession(user.activeSessionId).catch(err => {
      console.error("Failed to destroy session")
   })
  }
}
module.exports = {userRegistration, userLogin, userLogOut, SendPasswordResetLink, resetPassword}