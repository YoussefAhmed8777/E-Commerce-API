const express = require('express');
const router = express.Router();
const {createUser, getUsers} = require('./../controllers/user.controller');
const { login } = require('../controllers/auth.controller');
const {authenticate} = require('./../middlewares/authentication.middleware');
const {authorize} = require('./../middlewares/authorize.middleware');

router.get('/', authenticate, authorize('admin'), getUsers);
router.post('/admin', createUser('admin'));
router.post('/', createUser('user'));
router.post('/login', login);

module.exports = router;