const express = require("express");
const router = express.Router();

const {
    SignUpController,
    SendOTPController,
    VerifyOTPController,
    LoginController
} = require("../Controllers/authController");


// Send OTP
router.post("/send-otp", SendOTPController);

// Verify OTP
router.post("/verify-otp", VerifyOTPController);

// Signup
router.post("/signup", SignUpController);

// Login
router.post("/login", LoginController);

module.exports = router;