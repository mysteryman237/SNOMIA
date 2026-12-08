const mongoose = require('mongoose');
const Joi = require('joi');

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
        maxlength: 80,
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
});

const User = mongoose.model('users', userSchema, 'users');

function validateUser(user) {
    const schema = Joi.object({
        fullName: Joi.string().min(3).max(255).required(),
        email: Joi.string().min(5).max(255).required().email().lowercase(),
        password: Joi.string().min(5).max(80).required()
    });

    return schema.validate(user);
}

module.exports = {
    User,
    validateUser
};
