const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
    make: {
        type: String,
        required: [true, 'Please add a make']
    },
    model: {
        type: String,
        required: [true, 'Please add a model']
    },
    year: {
        type: Number,
        required: [true, 'Please add a year']
    },
    price: {
        type: Number,
        required: [true, 'Please add a price']
    },
    color: {
        type: String,
        required: [true, 'Please add a color']
    },
    mileage: {
        type: Number,
        required: [true, 'Please add mileage']
    },
    description: {
        type: String
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Car', carSchema);
