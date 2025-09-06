const jwt = require('jsonwebtoken');
const User = require('./../models/user.model');
const catchAsync = require('./../utilities/catch-async.util');

exports.authenticate = async (req, res, next)=>{
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      message:'No Token Provided'
    });
  }
  const token = authHeader.split(' ')[1];
  try {
    const decode = jwt.verify(token, process.env.JWT_KEY);
    const user = await User.findById(decode.id).select('-password');
    req.user = user;
    next();
  } catch (error) {
    console.log(error);
    console.log(error.message);
    return res.status(403).json({
      message:'Invalid Token or Expired'
    })
  }
}