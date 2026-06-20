const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema({
    route: { type: mongoose.Schema.Types.ObjectId, ref: 'Route', required: true },
    driver: { type: mongoose.Schema.Types.ObjectId, ref: 'Driver', required: true },
    vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
    departureTime: { type: Date, required: true },
    arrivalTime: { type: Date, required: true },
    status: { type: String, enum: ['Scheduled', 'In Transit', 'Completed', 'Delayed'], default: 'Scheduled' }
}, { timestamps: true });

module.exports = mongoose.model('Schedule', scheduleSchema);
