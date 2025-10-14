// server/models/User.js
const mongoose = require('mongoose');

// User schema adapted from ER diagram
const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        maxlength: 50
    },
    // store the hashed password here
    passwordHash: {
        type: String,
        required: true,
        maxlength: 100
    },
    email: {
        type: String,
        required: false,
        maxlength: 100,
        trim: true
    },
    role: {
        type: String,
        required: false,
        maxlength: 50,
        default: 'user'
    }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);