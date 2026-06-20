const express = require('express');
const router = express.Router();
const Driver = require('../models/Driver');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

// Get all drivers
router.get('/', async (req, res) => {
    try {
        const drivers = await Driver.find();
        res.json(drivers);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add a new driver
router.post('/', authenticateToken, authorizeRoles('admin', 'manager'), async (req, res) => {
    const driver = new Driver({
        name: req.body.name,
        licenseNumber: req.body.licenseNumber,
        contact: req.body.contact,
        assignedRoute: req.body.assignedRoute,
        experience: req.body.experience,
        nic: req.body.nic,
        expireDate: req.body.expireDate
    });

    try {
        const newDriver = await driver.save();
        res.status(201).json(newDriver);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Update driver
router.put('/:id', authenticateToken, authorizeRoles('admin', 'manager'), async (req, res) => {
    try {
        const driver = await Driver.findById(req.params.id);
        if (!driver) {
            return res.status(404).json({ message: 'Driver not found' });
        }
        Object.assign(driver, req.body);
        const updatedDriver = await driver.save();
        res.json(updatedDriver);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete driver
router.delete('/:id', authenticateToken, authorizeRoles('admin', 'manager'), async (req, res) => {
    try {
        const driver = await Driver.findById(req.params.id);
        if (!driver) {
            return res.status(404).json({ message: 'Driver not found' });
        }
        await driver.remove();
        res.json({ message: 'Driver removed successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;