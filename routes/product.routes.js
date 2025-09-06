const upload = require('../middlewares/upload.middleware');
const {getProductByRoute, getProducts, updateProductByRoute, createProduct} = require('./../controllers/product.controller');
const {authenticate} = require('./../middlewares/authentication.middleware');
const {authorize} = require('./../middlewares/authorize.middleware');
const express = require('express');
const router = express.Router();

router.get('/', getProducts);
router.get('/:route', getProductByRoute);
// router.post('/', authenticate, authorize('admin'), createProduct);
router.post('/', upload.single('img'),createProduct);
// router.put('/:route', authenticate, authorize('admin'), updateProductByRoute);
router.put('/:route', upload.single('img'), updateProductByRoute);

module.exports = router;