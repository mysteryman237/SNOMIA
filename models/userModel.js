const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        trim: true,
        minlength: 3,
        maxlength: 255,
        required: true,
    },
    email: {
        type: String,
        trim: true,
        minlength: 5,
        maxlength: 255,
        required: true,
        unique: true,
        lowercase: true,
    },
    hashPassword : {
        type: String,
        maxlength: 250,
        required: true,
        select: false,
    },
    role:{
        type: String, enum: ['parent', 'admin', 'instructor'], default: 'parent'
    },
    consents: {
    termsVersion : {type : String, required : true},
    privacyVersion : {type : String, required : true},
    acceptedAt: {
        type : Date, default : Date.now }
    },
    isActive: {
        type: Boolean,
        default: true
    },
    activeSessionId: {
        type: String,
        default: null
    },
    passwordResetToken: {
        type: String,
        default: null
    },
    passwordResetTokenTime: {
        type: Date,
        default: null
    },
    deletedAt: {
        type: Date,
        default: null
    }
});
userSchema.methods.verifyPassword = async function(userPassword){
    return await bcrypt.compare(userPassword, this.hashPassword);
}

const User = mongoose.model('users', userSchema, 'users');


module.exports = User ;
