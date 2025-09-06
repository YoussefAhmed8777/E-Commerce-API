const Purchase = require('./../models/purchase.model');
const Product = require('./../models/product.model');
const mongoose = require('mongoose');

exports.getPurchases = async (req, res)=>{
  const purchases = await Purchase.find().populate([{path:'user', select:'-password'}, {path:'product'}]);
  // const purchases = await Purchase.find().populate([{path:'product'}]);
  res.status(200).json({
    message:'Purchases Retrieved',
    data: purchases
  });
};

exports.getUserPurchases = async (req, res)=>{
  // const purchases = await Purchase.findById({user:req.user._id}).populate('product');
  const purchases = await Purchase.findById({user:'68a547438cf11454f363e625'}).populate('product');
  res.status(200).json({
    message:'User Purchases',
    data: purchases
  });
};

exports.addPurchase = async (req, res)=>{
  const {product, price, quantity} = req.body;
  try {
    const updateProduct = await Product.findOneAndUpdate({
      _id:product,
      stock:{$gte:quantity},
    },{
      $inc:{stock:-quantity},
    },{
      new:true
    });
    
    if (!updateProduct) {
      throw new Error('Product is unavailable or out of stock');
    }

    const user = '68a547438cf11454f363e625';
    const purchase = await Purchase.create([{user, product, price, quantity}]);
    res.status(201).json({
      message:'Purchase Added Successfully',
      data: purchase
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  };
};