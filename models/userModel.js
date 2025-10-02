const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a name'],
        unique: true
    },
    isBirthdayPerson: {
        type: Boolean,
        default: false,
    },
    gameScore: {
        type: Number,
        default: 0,
    },
    // We can add more fields like wishes made, gifts given, etc.
}, {
    timestamps: true,
});

module.exports = mongoose.model('User', userSchema);