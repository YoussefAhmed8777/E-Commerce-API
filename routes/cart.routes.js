const express = require('express');
const router = express.Router();
const {addToCart, getCartData} = require('./../controllers/cart.controller');

router.get('/', getCartData);
router.post('/', addToCart);

module.exports = router;