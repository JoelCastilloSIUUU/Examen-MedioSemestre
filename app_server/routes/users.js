const express = require('express');
const router = express.Router();
const ctrlUsers = require('../controllers/users');

router.get('/users_add', ctrlUsers.renderAddForm);
router.post('/users_add', ctrlUsers.createUser);

router.get('/users_update', ctrlUsers.renderUpdateForm);
router.post('/users_update/search', ctrlUsers.findUser);
router.post('/users_update/:userId', ctrlUsers.updateUser);

module.exports = router;