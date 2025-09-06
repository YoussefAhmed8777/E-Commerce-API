const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
  purchase:{
    type: mongoose.Schema.Types.ObjectId,
    ref:'Purchase',
    required:true
  },
  user:{
    type: mongoose.Schema.Types.ObjectId,
    ref:'User',
    required:true
  },
  product:{
    type: mongoose.Schema.Types.ObjectId,
    ref:'Product',
    required:true
  },
  order:{
    type: mongoose.Schema.Types.ObjectId,
    ref:'Order',
    required:true
  },
},{timestamps:true});

module.exports = mongoose.model('Cart', cartSchema);