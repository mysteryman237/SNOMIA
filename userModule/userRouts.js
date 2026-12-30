const express = require('express');
const router = express.Router();
const auth = require('../authModule/authMiddleware');
const userController = require('./userController');
const userValidation = require('./userValidation')

router.use(auth.authenticateRequest)

router.get('/profile',
    userController.getUserProfile
);
router.patch('/profile',
    userValidation.validate,
    userController.updateProfile
)
router.delete('/account',
    userController.deleteAccount
);
module.exports = router