const express = require('express');
const router = express.Router();
const { createSubSubCategory, getSubSubCategory, updateSubSubCategory } = require('./../controllers/sub-sub-category.controller');

router.get('/', getSubSubCategory);
router.post('/', createSubSubCategory);
router.put('/:title', updateSubSubCategory);

module.exports = router;