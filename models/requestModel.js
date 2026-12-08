const mongoose = require('mongoose');
const Joi = require('joi');

const requestSchema = new mongoose.Schema({
    parentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users', index: true, required: true,
    },
    programId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Programs', index: true, required: true,
    },
    student: {
        fullName: {
                type: String,
                trim: true,
                minlength: 3,
                maxlength: 255,
                required: true,
            },
            dob: {
                type: Date,
                required: true,
            },
            country: {
                type: String,
                trim: true,
                minlength: 3,
                maxlength: 255,
                required: true,
            },
            photo: {
                type: String,
                trim: true,
            },
           relationship: {
                type: String,
                trim: true,
                minlength: 3,
                maxlength: 255,
                required: true,
            },
            medStatus: {
                type: String,
                trim: true,
                minlength: 3,
                maxlength: 255,
                required: true,
            },
            medDetails: {
                type: String,
                trim: true,
                minlength: 5,
                maxlength: 255,
            }
    },
    consents: {
        accepted: {
            type: Boolean, required: true, validate: v => v === true
        },
        termsVersion: String,
        privacyVersion: String,
        acceptedAt: {
            type: Date,
            default: Date.now,
        }
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'], default: 'pending',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    }
})

function validateRequest(request) {
    const schema = Joi.object({
        programId: Joi.string().hex().min(24).max(24).required(),
        student: Joi.object({
            fullName: Joi.string().min(3).max(255).required(),
            dob: Joi.date().required(),
            country: Joi.string().min(3).max(255).required(),
            photo: Joi.string().uri().optional(),
            relationship: Joi.string().min(3).max(255).required(),
            medStatus: Joi.string().min(3).max(255).required(),
            medDetails: Joi.string().min(3).max(255).optional()
        }).required(),
        consents: Joi.object({ accepted: Joi.boolean().required().valid(true) }).required()
    });

    return schema.validate(request);
}

const Request = mongoose.model('Request', requestSchema, 'requests');

module.exports = { Request, validateRequest};
