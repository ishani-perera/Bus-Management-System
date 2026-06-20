const express = require('express');
const Schedule = require('../models/Schedule');
const Driver = require('../models/Driver');
const Vehicle = require('../models/Vehicle');
const RouteModel = require('../models/Route');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const schedules = await Schedule.find()
            .populate('route')
            .populate('driver')
            .populate('vehicle');
        res.json(schedules);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/', authenticateToken, authorizeRoles('admin', 'manager'), async (req, res) => {
    const { routeId, driverId, vehicleId, departureTime, arrivalTime } = req.body;
    if (!routeId || !driverId || !vehicleId || !departureTime || !arrivalTime) {
        return res.status(400).json({ message: 'All schedule fields are required' });
    }

    const departure = new Date(departureTime);
    const arrival = new Date(arrivalTime);
    if (arrival <= departure) {
        return res.status(400).json({ message: 'Arrival time must be after departure time' });
    }

    try {
        const routeExists = await RouteModel.findById(routeId);
        const driverExists = await Driver.findById(driverId);
        const vehicleExists = await Vehicle.findById(vehicleId);

        if (!routeExists || !driverExists || !vehicleExists) {
            return res.status(404).json({ message: 'Route, driver, or vehicle not found' });
        }

        const conflicts = await Schedule.find({
            $or: [
                { driver: driverId },
                { vehicle: vehicleId }
            ],
            $and: [
                { departureTime: { $lt: arrival } },
                { arrivalTime: { $gt: departure } }
            ]
        });

        if (conflicts.length > 0) {
            return res.status(409).json({ message: 'Scheduling conflict detected for selected driver or vehicle' });
        }

        const schedule = new Schedule({
            route: routeId,
            driver: driverId,
            vehicle: vehicleId,
            departureTime: departure,
            arrivalTime: arrival
        });

        const savedSchedule = await schedule.save();
        res.status(201).json(await savedSchedule.populate('route driver vehicle'));
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.delete('/:id', authenticateToken, authorizeRoles('admin', 'manager'), async (req, res) => {
    try {
        const schedule = await Schedule.findById(req.params.id);
        if (!schedule) {
            return res.status(404).json({ message: 'Schedule not found' });
        }
        await schedule.remove();
        res.json({ message: 'Schedule deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
