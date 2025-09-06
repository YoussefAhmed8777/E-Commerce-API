const mongoose = require('mongoose');

const testimonialsSchema = new mongoose.Schema({
  user:{
    type: mongoose.Schema.Types.ObjectId,
    ref:'User',
    required:true
  },
  message:{
    type: String,
    required:true,
    minlength:4,
    maxlength:200
  },
},{timestamps:true});

module.exports = mongoose.model('Testimonials', testimonialsSchema);