const mongoose = require('mongoose');

const programsSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        minlength: 3,
        maxlength: 255,
        required: true,
    },
    description: {
        type: String,
        trim: true,
        minlength: 3,
        maxlength: 255,
        required: true,
    },
    details: {
        type: [String],
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    seats: {
        type: Number,
        required: true,
        min: 0,
    },
    takeSeats: {
        type: Number,
        required: true,
        min: 0,
        default: 0
    }
});

const Programs = mongoose.model('Programs', programsSchema, 'programs');

module.exports = Programs;