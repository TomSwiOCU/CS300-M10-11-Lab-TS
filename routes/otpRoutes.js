// Route definition for OTP endpoints

const express = require('express');
const router = express.Router();
const otpController = require('../controllers/otpController');

// POST /api/otp/send - Generates and sends/delivers the OTP tot the user / front-end application
router.post('/send', otpController.sendOTP);

// POST /api/otp/verify - Route to verify otp inputted by a user
router.post('/verifty', otpController.verifyOTP);

module.exports = router;