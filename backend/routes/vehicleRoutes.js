const express = require('express');
const router = express.Router();
const Vehicle = require('../models/Vehicle');

// Get all vehicles
router.get('/', async (req, res) => {
    try {
        const vehicles = await Vehicle.find();
        res.json(vehicles);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add a new vehicle
router.post('/', async (req, res) => {
    const vehicle = new Vehicle({
        registrationNumber: req.body.registrationNumber,
        capacity: req.body.capacity,
        availability: req.body.availability
    });

    try {
        const newVehicle = await vehicle.save();
        res.status(201).json(newVehicle);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;