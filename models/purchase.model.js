const mongoose = require('mongoose');

const purchaseSchema = new mongoose.Schema({
  user:{
    //making a reference to the user schema
    type:mongoose.Schema.Types.ObjectId, 
    ref:'User',
    required:true
  },
  product:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'Product',
    required:true
  },
  quantity:{
    type: Number,
    required:true
  },
  price:{
    type: Number,
    required:true
  },
},{timestamps:true});

module.exports = mongoose.model('Purchase', purchaseSchema);