const mongoose = require('mongoose');

const subCategorySchema = new mongoose.Schema({
  title:{
    type: String,
    required:true,
    minlength:3,
  }
});

module.exports = mongoose.model('subCategory', subCategorySchema);