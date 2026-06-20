const express = require('express');
const RouteModel = require('../models/Route');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const routes = await RouteModel.find();
        res.json(routes);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/', authenticateToken, authorizeRoles('admin', 'manager'), async (req, res) => {
    const { routeName, stops, distanceKM, active } = req.body;
    if (!routeName || !stops || !distanceKM) {
        return res.status(400).json({ message: 'Route name, stops, and distance are required' });
    }

    try {
        const route = new RouteModel({ routeName, stops, distanceKM, active });
        const savedRoute = await route.save();
        res.status(201).json(savedRoute);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.put('/:id', authenticateToken, authorizeRoles('admin', 'manager'), async (req, res) => {
    try {
        const route = await RouteModel.findById(req.params.id);
        if (!route) {
            return res.status(404).json({ message: 'Route not found' });
        }

        route.routeName = req.body.routeName ?? route.routeName;
        route.stops = req.body.stops ?? route.stops;
        route.distanceKM = req.body.distanceKM ?? route.distanceKM;
        route.active = req.body.active ?? route.active;

        const updatedRoute = await route.save();
        res.json(updatedRoute);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete('/:id', authenticateToken, authorizeRoles('admin', 'manager'), async (req, res) => {
    try {
        const route = await RouteModel.findById(req.params.id);
        if (!route) {
            return res.status(404).json({ message: 'Route not found' });
        }
        await route.remove();
        res.json({ message: 'Route deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
