const express = require('express');
const router = express.Router();
const Restaurant = require('../models/Restaurant');

// GET /restaurants - Return all restaurant details OR sorted by restaurant_id
// When sortBy query param is provided, returns selected columns sorted
router.get('/', async (req, res) => {
    try {
        const { sortBy } = req.query;

        if (sortBy) {
            // Requirement 6: Sort by restaurant_id with selected columns
            const sortOrder = sortBy.toUpperCase() === 'DESC' ? -1 : 1;
            const restaurants = await Restaurant.find()
                .select('_id cuisine name borough restaurant_id')
                .sort({ restaurant_id: sortOrder });
            res.json(restaurants);
        } else {
            // Requirement 4: Return all restaurant details (all columns)
            const restaurants = await Restaurant.find();
            res.json(restaurants);
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET /restaurants/cuisine/:cuisine - Filter by cuisine type
// Requirement 5: Return all columns filtered by cuisine
router.get('/cuisine/:cuisine', async (req, res) => {
    try {
        const restaurants = await Restaurant.find({
            cuisine: req.params.cuisine
        });
        res.json(restaurants);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET /restaurants/Delicatessen - Delicatessen not in Brooklyn
// Requirement 7: cuisine = Delicatessen AND borough != Brooklyn
// Selected columns: cuisine, name, borough (exclude _id)
// Sorted by name in ascending order
router.get('/Delicatessen', async (req, res) => {
    try {
        const restaurants = await Restaurant.find({
            cuisine: 'Delicatessen',
            borough: { $ne: 'Brooklyn' }
        })
            .select('cuisine name borough -_id')
            .sort({ name: 1 });
        res.json(restaurants);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
