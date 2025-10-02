const asyncHandler = require('express-async-handler');
const Wish = require('../models/wishModel');

// @desc    Create a new wish
// @route   POST /api/wishes
// @access  Private (for non-birthday person)
const createWish = asyncHandler(async (req, res) => {
    const { text } = req.body;
    // For now, let's assume the user ID is passed in the request body from the frontend
    const userId = req.body.userId; // This would typically come from a JWT token in middleware

    if (!text || !userId) {
        res.status(400);
        throw new Error('Please add a wish and user ID');
    }

    const wish = await Wish.create({
        user: userId,
        text,
    });

    res.status(201).json(wish);
});

// @desc    Get all wishes
// @route   GET /api/wishes
// @access  Private (for birthday person)
const getAllWishes = asyncHandler(async (req, res) => {
    // You could add logic here to only allow the birthday person to view these
    const wishes = await Wish.find({}).populate('user', 'name'); // Populating user to show name

    res.status(200).json(wishes);
});

module.exports = {
    createWish,
    getAllWishes,
};