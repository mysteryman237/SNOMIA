const authRepo = require('./authRepository')

async function authenticateRequest(req, res, next){

   try{
    if(!req.session || !req.session.userId) 
        return res.status(401).send("Authentication failed");

     const userId = req.session.userId;
     const sessionID = req.sessionID;

     const user = await authRepo.findAuthenticatedUser(userId, sessionID);
     if(!user)
        return res.status(401).send("Active session has expired");

     req.user = user;
     return next()
     
   }catch(err){
    next(err)
   }
}
module.exports = {authenticateRequest}