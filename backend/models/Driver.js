const mongoose = require('mongoose');

const driverSchema = new mongoose.Schema({
    name: { type: String, required: true },
    nic: { type: String },
    licenseNumber: { type: String, required: true },
    contact: { type: String, required: true },
    assignedRoute: { type: String, default: 'Not Assigned' },
    expireDate: { type: Date },
    experience: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Driver', driverSchema);