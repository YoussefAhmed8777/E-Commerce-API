const express = require('express');
const router = express.Router();
const {getAllCategories, getCategoryByTitle, updateCategory, createCategory} = require('./../controllers/category.controller');

router.get('/', getAllCategories);
// router.get('/:title', getCategoryByTitle);
router.post('/', createCategory);
// router.put('/:title', updateCategory);

module.exports = router;