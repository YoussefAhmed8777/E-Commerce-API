const User = require('./../models/user.model');
const jwt = require('jsonwebtoken');

const signInToken = (user) =>{
  return jwt.sign({
      id:user._id,
      name:user.name,
      role:user.role
    },
    process.env.JWT_KEY,
    {expiresIn:process.env.JWT_EXPIRES_IN}
  );
};

exports.login = async (req, res)=>{
  const {email, password} = req.body;
  const user = await User.findOne({email});
  if(!user || !(await user.correctPassword(password))){
    res.status(401).json({
      message:'Invalid Email Or Password'
    });
  }else {
    res.status(200).json({
      message:'Logging You In',
      token:signInToken(user)
    })
  }
};