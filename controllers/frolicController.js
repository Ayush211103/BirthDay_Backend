const asyncHandler = require('express-async-handler');
const User = require('../models/userModel');

// @desc    Update a user's game score
// @route   POST /api/frolic/score
// @access  Private (for any user playing the game)
const updateGameScore = asyncHandler(async (req, res) => {
    const { userId, score } = req.body;

    // Check for user ID and a valid score
    if (!userId || score === undefined) {
        res.status(400);
        throw new Error('Please provide a user ID and score');
    }

    const user = await User.findById(userId);

    if (!user) {
        res.status(404);
        throw new Error('User not found');
    }

    // Update the game score. We'll add the new score to the existing one.
    user.gameScore = (user.gameScore || 0) + score;
    await user.save();

    res.status(200).json({
        message: 'Score updated successfully',
        updatedUser: {
            _id: user._id,
            name: user.name,
            gameScore: user.gameScore
        }
    });
});

// @desc    Get the leaderboard (top 3 and all scores)
// @route   GET /api/frolic/leaderboard
// @access  Public (for everyone to see)
const getLeaderboard = asyncHandler(async (req, res) => {
    // Get the top 3 players by score
    const top3 = await User.find({})
        .sort({ gameScore: -1 })
        .limit(3)
        .select('name gameScore');

    // Get all players and their scores for the admin view
    const allScores = await User.find({})
        .sort({ gameScore: -1 })
        .select('name gameScore');

    res.status(200).json({
        top3,
        allScores
    });
});

module.exports = {
    updateGameScore,
    getLeaderboard,
};