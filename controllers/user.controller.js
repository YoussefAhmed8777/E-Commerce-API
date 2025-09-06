const User = require('./../models/user.model');
const catchAsync = require('./../utilities/catch-async.util');

exports.getUsers = catchAsync(
  async (req, res)=>{
    const users = await User.find().select('-password');
    res.status(200).json({
      message:'Users Successfully Retrieved',
      data:users
    });
  }
);

exports.createUser = (role)=>{
  return async (req, res)=>{
      const {name, email, password, phone} = req.body;
      const user = User.create({name, email, password, phone, role});
      res.status(201).json({
        message:`${role} Created Successfully`,
        data: user
      });
    }
};