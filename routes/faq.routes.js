const express = require('express');
const router = express.Router();
const {getAllFAQ, updateFAQ, createFAQ} = require('./../controllers/faq.controller');

router.get('/', getAllFAQ);
router.post('/', createFAQ);
// router.put('/:question', updateFAQ);

module.exports = router;