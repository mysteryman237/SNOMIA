const userSevice = require('./userService')
const SessionService = require('../authModule/sessionManagement')

async function getUserProfile(req, res, next){
     try{
        const user = await userSevice.getProfile(req.user._id)
        res.status(200).send(user)
     }catch(err){
       next(err)
     }
}
async function updateProfile(req, res, next){
    try{
        const user = await userSevice.updateProfile(req.user._id, req.body);
        res.status(200).send(user);
    }catch(err){
        next(err)
    }
}
async function deleteAccount(req, res, next){
    try{
        const sessionGate = SessionService.sessionGate(req)
        const account = await userSevice.deleteAccount(req.user._id, sessionGate)
        res.status(200).send(account)
    }catch(err){
        next(err)
    }
}
module.exports = {getUserProfile, updateProfile, deleteAccount}