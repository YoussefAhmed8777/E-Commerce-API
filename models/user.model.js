// importing mongoose and bcrypt to use them
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const validator = require('validator');

// creating new userSchema by using mongoose
const userSchema = new mongoose.Schema({
  name:{
    type: String,
    required:true,
    trim:true
  },
  email:{
    type: String,
    required:true,
    unique:true,
    trim:true
  },
  password:{
    type: String,
    required:true,
  },
  phone:{
    type: Number,
    required:true,
    minlength:11,
    maxlength:11,
  },
  role:{
    type: String,
    enum:['admin', 'user'],
    default:'user'
  },
},{timestamps:true});

// 
userSchema.pre('save', async function(next){
  if (!this.isModified('password')) {
    next();
  }
  // here we are hashing/encrypting the password entered for being more secure
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// here we are creating a function that compares entered and registered passwords using bcrypt
userSchema.methods.correctPassword = async function(inputPassword){
  return await bcrypt.compare(inputPassword, this.password);
};

// Do not forget to export the model 
module.exports = mongoose.model('User', userSchema);