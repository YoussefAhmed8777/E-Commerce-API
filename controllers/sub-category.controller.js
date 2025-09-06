const subCategory = require('./../models/sub-category.model');

exports.getSubCategory = async (req, res)=>{
  const subCategories = await subCategory.find();
  res.status(200).json({
    message:'Sub-Categories Retreived',
    data: subCategories
  });
};

exports.createSubCategory = async (req, res)=>{
  const {title} = req.body;
  const subcategory = await subCategory.create({title});
  res.status(201).json({
    message:'Sub-Category Created',
    data: subcategory
  });
};

exports.updateSubCategory = async (req, res)=>{
  const updatedData = req.body;
  const currentData = req.params.subcategory;
  const subcategory = await subCategory.findOneAndUpdate(currentData, updatedData, {new:true});
  res.status(200).json({
    message:'Sub-Category Updated',
    data: subcategory
  });
};