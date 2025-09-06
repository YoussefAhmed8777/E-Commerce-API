const Testimonials = require('./../models/testimonials.model');

exports.getAllTestimonials = async (req, res)=>{
  const testimonials = await Testimonials.find();
  res.status(200).json({
    message:'Testimonials Retrieved',
    data: testimonials
  });
};

exports.createTestimonial = async (req, res)=>{
  const {message} = req.body;
  const testimonial = await Testimonials.create({user, message});
  res.status(201).json({
    message:'Testimonial Created',
    data: testimonial
  });
};