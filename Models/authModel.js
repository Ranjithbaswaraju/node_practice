
const mongoose = require("mongoose");

const AuthSchema = new mongoose.Schema({

    userName: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ["TL", "Employee"],
        required: true
    },

    isEmailVerified: {
        type: Boolean,
        default: false
    },

    otp: {
        type: String,
        default: null
    },

    otpExpiry: {
        type: Date,
        default: null
    }

}, { timestamps: true });

const AuthModel = mongoose.model("Login_Auth", AuthSchema);

module.exports = AuthModel;
