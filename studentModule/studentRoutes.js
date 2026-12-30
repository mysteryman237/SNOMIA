const express = require('express');
const router = express.Router();
const studentController = require('./studentController')
const authorize = require('../authModule/authorizMiddleware')
const auth = require('../authModule/authenMiddleware');
const studentValidate = require('./studentValidation');

router.use(auth.authenticateRequest);

router.get('/students',
    studentController.getStudent
);
router.get('/admin/students',
    authorize.authorization,
    studentController.getAllStudents
)
router.put('/student/:studentId',
    studentValidate.studentValidate,
    studentController.updateStudent
);
router.delete('/student/:studentId',
    authorize.authorization,
    studentController.adminDeleteStudent
);