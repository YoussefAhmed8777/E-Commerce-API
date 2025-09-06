const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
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
  shippingStatus:{
    type: String,
    enum:['pending', 'ready for shipping', 'cancelled', 'shipped', 'rejected', 'received', 'preparing'],
    default:'pending',
    required:true,
  },
},{timestamps:true});

module.exports = mongoose.model('Order', orderSchema);