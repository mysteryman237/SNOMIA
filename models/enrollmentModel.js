const mongoose = require('mongoose');

const enrollmentSchema = new mongoose.Schema({
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student'
    },
    programId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Programs', required: true,
    },
    priceAtEnrollment: {
        type: Number,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    results: [{
        details: {
            type: String,
            trim: true,
        },
        exercise: [{
            name: {
                type: String,
                trim: true,
            },
            score: {
                type: Number,
                min: 0,
                max: 100,
            },
        }],
  createdAt: {
            type: Date,
            default: Date.now,
     }
    }]
});
enrollmentSchema.index({ studentId: 1, programId: 1 }, { unique: true });

const Enrollment = mongoose.model('enrollments', enrollmentSchema, 'enrollments');
module.exports = Enrollment;