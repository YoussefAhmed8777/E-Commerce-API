const Product = require('./../models/product.model');

exports.getProducts = async (req, res)=>{
  const products = await Product.find().populate([{path:'category'}]);
  res.status(200).json({
    message:'Products Retrieved',
    data:products
  });
};

exports.getProductByRoute = async (req, res)=>{
  // const {route} = req.params.route;
  const product = await Product.findOne({route:req.params.route});
  if(product){
    res.status(200).json({
      message:'Product Is Retrieved',
      data:product
    });
  }else{
    res.status(404).json({
      message:'Product Is Not Found',
      data:product
    });
  }
};

exports.createProduct = async (req, res)=>{
  const {title, description, price, stock, route, category, subCategory, subSubCategory} = req.body;
  const imgUrl = req.file ? req.file.filename : '';
  const product = await Product.create({title, description, price, stock, route, category,  subCategory, subSubCategory, imgUrl});
  res.status(201).json({
    message:'Product Is Created Successfully',
    data:product
  });
};

// rethink this logic
exports.updateProductByRoute = async (req, res)=>{
  const updateData = req.body;
  const currentRoute = req.params.route;
  const productData = await Product.findOneAndUpdate(currentRoute, updateData);
  res.status(200).json({
    message:'Product Data Is Updated',
    data:productData
  });
};