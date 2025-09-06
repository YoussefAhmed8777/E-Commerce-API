const Category = require('./../models/category.model');

exports.getAllCategories = async (req, res)=>{
  const categories = await Category.find();
  res.status(200).json({
    message:'Categories retrieved successfully',
    data: categories
  });
};

// rethink this logic as it can not get category by title
exports.getCategoryByTitle = async (req, res)=>{
  const {title} = req.params.title;
  const category = await Category.findOne({title});
  res.status(200).json({
    message:'Category Retrieved successfully',
    data: category
  });
};

exports.createCategory = async (req, res)=>{
  const {title} = req.body;
  const category = await Category.create({title});
  res.status(201).json({
    message:'Category Created Successfully',
    data:category
  })
}

// rethink this logic as it only updates the first response that finds
exports.updateCategory = async (req, res)=>{
  const updateData = req.body;
  const currentCategory = req.params.category;
  const category = await Category.findOneAndUpdate(currentCategory, updateData);
  res.status(200).json({
    message:'Category Updated',
    data: category
  });
};