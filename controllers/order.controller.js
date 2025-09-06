const mongoose = require('mongoose');
const Order = require('./../models/order.model');

exports.getOrders = async (req, res)=>{
  const orders = await Order.find().populate([{path:'product'}, {path:'user', select:'-password'}]);
  res.status(200).json({
    message:'Orders Retrieved',
    data: orders
  });
};

exports.createOrder = async (req, res)=>{
  const {purchase, user, product, shippingStatus} = req.body;
  const order = await Order.create({purchase, user, product, shippingStatus});
  res.status(201).json({
    message:'Order Placed Successfully',
    data: order
  });
};