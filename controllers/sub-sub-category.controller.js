const subSubCategory = require('./../models/sub-sub-category.model');

exports.getSubSubCategory = async (req, res)=>{
  const subSubCategories = await subSubCategory.find();
  res.status(200).json({
    message:'Sub-Sub-Categories Retreived',
    data: subSubCategories
  });
};

exports.createSubSubCategory = async (req, res)=>{
  const {title} = req.body;
  const subSubcategory = await subSubCategory.create({title});
  res.status(201).json({
    message:'Sub-Sub-Category Created',
    data: subSubcategory
  });
};

exports.updateSubSubCategory = async (req, res)=>{
  const updatedData = req.body;
  const currentData = req.params.subcategory;
  const subSubCategory = await subSubCategory.findOneAndUpdate(currentData, updatedData, {new:true});
  res.status(200).json({
    message:'Sub-Sub-Category Updated',
    data: subSubCategory
  });
};