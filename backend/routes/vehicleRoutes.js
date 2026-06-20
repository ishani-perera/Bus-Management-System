const express = require('express');
const router = express.Router();
const Vehicle = require('../models/Vehicle');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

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
router.post('/', authenticateToken, authorizeRoles('admin', 'manager'), async (req, res) => {
    const vehicle = new Vehicle({
        registrationNumber: req.body.registrationNumber,
        capacity: req.body.capacity,
        availability: req.body.availability,
        brand: req.body.brand,
        type: req.body.type,
        fuel: req.body.fuel,
        year: req.body.year
    });

    try {
        const newVehicle = await vehicle.save();
        res.status(201).json(newVehicle);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.put('/:id', authenticateToken, authorizeRoles('admin', 'manager'), async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id);
        if (!vehicle) {
            return res.status(404).json({ message: 'Vehicle not found' });
        }
        Object.assign(vehicle, req.body);
        const updatedVehicle = await vehicle.save();
        res.json(updatedVehicle);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete('/:id', authenticateToken, authorizeRoles('admin', 'manager'), async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id);
        if (!vehicle) {
            return res.status(404).json({ message: 'Vehicle not found' });
        }
        await vehicle.remove();
        res.json({ message: 'Vehicle removed successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;