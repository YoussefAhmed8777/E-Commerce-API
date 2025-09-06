const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title:{
    type: String,
    required:true,
    // trim:true,
    minlength:4,
    // maxlength:30,
  },
  description:{
    type: String,
    required:true,
    // trim:true,
    minlength:4,
    maxlength:130,
  },
  price:{
    type: Number,
    required:true,
    trim:true,
  },
  imgUrl:{
    type: String,
    // required:true,
    trim:true,
  },
  route:{
    type: String,
    required:true,
    trim:true,
  },
  stock:{
    type: Number,
    required:true,
    trim:true,
  },
  category:{
    type: mongoose.Schema.Types.ObjectId,
    ref:'Category',
    required:true,
    trim:true,
  },
  subCategory:{
    type: mongoose.Schema.Types.ObjectId,
    ref:'subCategory',
    required:true,
    trim:true,
  },
  subSubCategory:{
    type: mongoose.Schema.Types.ObjectId,
    ref:'sub-SubCategory',
    required:true,
    trim:true,
  },
  isDisabled:{
    type: Boolean,
    default: false
  }
}, {timestamps:true});

module.exports = mongoose.model('Product', productSchema);