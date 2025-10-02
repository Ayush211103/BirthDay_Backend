const asyncHandler = require('express-async-handler');
const User = require('../models/userModel');

// @desc    Authenticate user by name
// @route   POST /api/users/auth
// @access  Public
const authUserByName = asyncHandler(async (req, res) => {
    const { name, birthdayPersonName } = req.body;

    if (!name) {
        res.status(400);
        throw new Error('Please enter a name');
    }

    // Check if the user already exists
    let user = await User.findOne({ name });
    let isBirthdayPerson = false;

    if (!user) {
        // If the user does not exist, create a new one
        if (name === birthdayPersonName) {
            isBirthdayPerson = true;
        }

        user = await User.create({
            name,
            isBirthdayPerson,
        });
    } else {
        // If the user exists, check if they are the birthday person
        isBirthdayPerson = user.isBirthdayPerson;
    }

    // You would typically generate a JWT token here
    // For now, we'll just send back user info
    if (user) {
        res.status(200).json({
            _id: user._id,
            name: user.name,
            isBirthdayPerson: isBirthdayPerson,
            message: `Welcome, ${user.name}!`,
        });
    } else {
        res.status(400);
        throw new Error('Invalid user data');
    }
});

module.exports = {
    authUserByName,
};