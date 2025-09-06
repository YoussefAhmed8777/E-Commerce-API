const mongoose = require('mongoose');

const subSubCategorySchema = new mongoose.Schema({
  title:{
    type: String,
    required:true,
    minlength:3,
  }
});

module.exports = mongoose.model('sub-SubCategory', subSubCategorySchema);