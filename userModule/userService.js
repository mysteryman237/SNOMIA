const UserRepo = require('./userRepository')

async function getProfile(userId){
    const user = await UserRepo.getUser(userId);
    return user
}

async function updateProfile(userId, credentials){
    const fullName = credentials.fullName.trim()
    if(!fullName){
        const error = new Error("Ivalid user Data");
        error.statusCode = 400;
        throw error
    }
    const user = await UserRepo.updateUser(userId, {fullName})
    if(!user){
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }
    return {
        _id: user._id,
        fullName: user.fullName,
        email: user.email
    }
}
async function deleteAccount(userId, sessionGate){
    const account = await UserRepo.deleteAccount(userId)
    if(!account){
        const error = new Error("Account not found");
        error.statusCode = 404;
        throw error;
    }
    if(account.activeSessionId){
        try{
            await sessionGate.destroySession(account.activeSessionId)
        }catch(err){
            consosle.log("Failed to delete active session", err)
        }
    }
  return {message: "Account deActivated succefully and will be deleted completed in 30 days"}
}
module.exports = {getProfile, updateProfile, deleteAccount};