const mongoose = require('mongoose');
const Cart = require('./../models/cart.model');

exports.getCartData = async (req, res)=>{
  const cart = await Cart.find().populate([{path:'user', select:'-password'}, {path:'product'}]);
  res.status(200).json({
    message:'Cart Data',
    data: cart
  });
};

exports.addToCart = async (req, res)=>{
  const {purchase, user, product, order} = req.body;
  const cart = await Cart.create({purchase, user, product, order});
  res.status(201).json({
    message:'Added To Cart',
    data: cart
  });
};