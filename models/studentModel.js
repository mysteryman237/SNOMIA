const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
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
    parentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users', index: true, required: true,
    },
    requestId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Request', index: true, unique: true,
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
            },
    isActive: {
        type : Boolean,
        default: true
    },
    deletedAt: {
        type : Date,
        default: null
    }
});

const Student = mongoose.model('Students', studentSchema, 'students');

module.exports = Student;
