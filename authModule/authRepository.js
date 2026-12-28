const User = require('../models/userModel');

async function findUser(email){
  return await User.findOne({ email}).select('+ hashPassword isActive');
}
async function saveUserInDB(userDetails){
  const user = new User(userDetails);
   await user.save()
   return user
}
//store a session in the database activeSessionId
async function UpdateUserSession(userId, newSession){
  const previusSession = await User.findOneAndUpdate(
    {_id: userId, isActive: true}, 
    { $set: {activeSessionId : newSession}},
    {returnDocument: 'before', projection: {activeSessionId: 1}}
    )
   return previusSession?.activeSessionId || null
}
//set activeSessionId to null. mosty for logout
async function updateActiveSession(sessionId){
    return await User.findOneAndUpdate(
      { activeSessionId: sessionId},
      { $set: {activeSessionId: null}},
      {returnDocument: 'before'})
}
async function updatePasswordToken(email, token, tokkenTime){
  return User.findOneAndUpdate({email},
    {$set: { passwordResetToken: token, passwordResetTokenTime: tokkenTime}}
  )
}
async function clearPasswordToken(passwordResetToken){
  return User.findOneAndUpdate({ passwordResetToken},
{$unset: {passwordResetToken: 1, passwordResetTokenTime: 1}})
}

async function resetPassword(passwordResetToken, newPassword){
  return User.findOneAndUpdate(
    {passwordResetToken, passwordResetTokenTime: {$gt: new Date()}}, 
    {$set: {hashPassword: newPassword},
   $unset: {passwordResetToken: 1, passwordResetTokenTime: 1, activeSessionId: 1}},
  {returnDocument: 'before', runValidators: true})
}
async function findAuthenticatedUser(userId, sessionID){
  return User.findOne({
    _id: userId, activeSessionId: sessionID, isActive: true
  }).select({hashPassword: 0, activeSessionId: 0, passwordResetToken: 0})
}
module.exports = {findUser, saveUserInDB, UpdateUserSession, clearPasswordToken, resetPassword,
                  updateActiveSession, updatePasswordToken, findAuthenticatedUser}