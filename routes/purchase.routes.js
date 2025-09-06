const express = require('express');
const router = express.Router();
const {addPurchase, getPurchases, getUserPurchases} = require('./../controllers/purchase.controller');
const {authenticate} = require('./../middlewares/authentication.middleware');
const {authorize} = require('./../middlewares/authorize.middleware');

// router.get('/', authenticate, authorize('admin'), getPurchases);
router.get('/', getPurchases);
// router.get('/:user', authenticate, authorize('user'), getUserPurchases);
router.get('/:user',  getUserPurchases);
// router.post('/', authenticate, authorize('user'), addPurchase);
router.post('/', addPurchase);

module.exports = router;