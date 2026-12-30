const express = require('express');
const router = express.Router();
const authValidate = require('./authValidate');
const authControl = require('./authController')
const authMiddleWare = require('./authenMiddleware')
const authRateLimit = require('./authRateLimit')


router.post('/register',
       authRateLimit.registerLimit,
       authValidate.validateRegistration,
       authControl.registration
);

router.post('/login',
       authRateLimit.loginLimit,
       authValidate.validateLogin,
       authControl.login
);

router.post('/logout',
       authMiddleWare.authenticateRequest, 
       authControl.logout
)
router.post('/passwordreset',
       authRateLimit.passwordResetLimit,
        authControl.passwordReset
       )
router.post('/passwordreset-confirm',
        authRateLimit.passwordUpdatLimit,
        authValidate.validateNewPassword, 
        authControl.passwordResetDB
       )
module.exports = router