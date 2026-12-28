const User = require('../models/userModel')


async function getUser(userId){
    return User.findById(userId).select(
        {hashPassword: 0, activeSessionId: 0, passwordResetToken: 0, passwordResetTokenTime: 0})
}
async function updateUser(userId, credentials){
 const allowdField = ['fullName'];
 let updatedFields = {};
 allowdField.forEach(field => {
   if(credentials[field] !== undefined){
     updatedFields[field] = credentials[field]
   }
 })
 if(Object.keys(updatedFields).length === 0)
    return null
    return User.findOneAndUpdate({_id: userId}, 
        {$set: updatedFields},
        {returnDocument: 'after', runValidators: true}
    )
}
async function deleteAccount(userId){
    return User.findOneAndUpdate({_id: userId}, {
        $set: {isActive: false, deletedAt: new Date()},
        $unset: {activeSessionId: 1}
    },
     {
        returnDocument: 'before', runValidators: true
    })
}
module.exports = {getUser, updateUser, deleteAccount}