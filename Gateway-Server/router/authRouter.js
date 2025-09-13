const express = require('express');
const {login} = require('../controller/Auth/loginController')
const {register} = require('../controller/Auth/registerController')
const {verifiedAccount} = require('../controller/Auth/verifiedAccountController')
const {sendOtp} = require('../controller/Auth/sendOtpController')
const {newPassword} = require('../controller/Auth/newPasswordController')
const {logout} = require('../controller/Auth/logoutController')
const router = express.Router();


router.post('/login', login)
router.post('/register', register)
router.post('/verified-account', verifiedAccount)
router.post('/send-otp',sendOtp)
router.post('/new-password',newPassword)
router.get('/logout', logout)


module.exports = router