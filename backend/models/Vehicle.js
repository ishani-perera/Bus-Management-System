const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
    registrationNumber: { type: String, required: true },
    brand: { type: String },
    type: { type: String },
    capacity: { type: Number, required: true },
    fuel: { type: String, default: 'Diesel' },
    year: { type: Number },
    availability: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Vehicle', vehicleSchema);