const authService = require('./authService')
const authSession = require('./sessionManagement')

async function registration(req, res, next){
  try{
      const user = await authService.userRegistration(req.body);

      res.status(201).send({
        message: "Your account was created Succesfully",
        details: user
      })
    }catch(err){
     next(err)
    }
}
async function login(req, res, next){
  const sessionGate = authSession.sessionGate(req)
  try{
     await authService.userLogin(req.body, sessionGate);
    res.status(201).send("Login Succesful")
  }catch(err){
    next(err)
  }
}
async function logout(req, res, next){
  const sessionGate = authSession.sessionGate(req)
  try{
     await authService.userLogOut(req.sessionID, sessionGate)
     res.status(201).send("Log out Succesful")
  }catch(err){
    next(err)
  }
}
async function passwordReset(req, res, next){
try{
     await authService.SendPasswordResetLink(req.body)
    res.status(200).send("Email sent Succesfully")
}catch(err){
  next(err)
}
}
async function passwordResetDB(req, res, next){
  try{
    const sessionGate = authSession.sessionGate(req)
    
    await authService.resetPassword(req.body, sessionGate)
    res.status(200).send("password updated")
  }catch(err){
    next(err)
  }
}
module.exports = {registration, login, logout, passwordReset, passwordResetDB}