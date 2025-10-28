const express = require('express');
const router = express.Router();
const controller = require('../controller/form.controller');

// User Routes
router.get('/users', controller.getAllUsers);
router.get('/users/:id', controller.getUserById);
router.post('/users', controller.createUser);
router.put('/users/:id', controller.updateUser);

// Department Routes
router.get('/departments', controller.getAllDepartments);

module.exports = router;


