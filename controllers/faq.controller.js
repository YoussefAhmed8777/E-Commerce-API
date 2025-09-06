const FAQ = require('./../models/faq.model'); 

exports.getAllFAQ = async (req, res)=>{
  const faq = await FAQ.find();
  console.log(faq);
  res.status(200).json({
    message:'FAQs are retrieved',
    data: faq,
  });
};

exports.createFAQ = async (req, res)=>{
  const {question, questionAnswer} = req.body;
  const faq = await FAQ.create({question, questionAnswer});
  res.status(200).json({
    message:'FAQ Is Created',
    data: faq
  });
};

// Rethink this logic
exports.updateFAQ =  async (req, res)=>{
  const updateData = req.body;
  const currentQuestion = req.params.question;
  const faq = await FAQ.findOneAndUpdate(currentQuestion, updateData);
  res.status(200).json({
    message:'FAQ Updated',
    data: faq
  });
};