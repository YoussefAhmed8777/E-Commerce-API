const mongoose = require('mongoose');

const faqSchema = new mongoose.Schema({
  question:{
    type: String,
    required:true,
    minlength:10,
    maxlength:50
  },
  questionAnswer:{
    type: String,
    required:true,
    minlength:10,
    maxlength:150
  },
},{timestamps:true});

module.exports = mongoose.model('FAQ', faqSchema);