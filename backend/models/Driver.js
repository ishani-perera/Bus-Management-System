const mongoose = require('mongoose');

const driverSchema = new mongoose.Schema({
    name: { type: String, required: true },
    licenseNumber: { type: String, required: true },
    contact: { type: String, required: true },
    assignedRoute: { type: String, default: 'Not Assigned' }
}, { timestamps: true });

module.exports = mongoose.model('Driver', driverSchema);