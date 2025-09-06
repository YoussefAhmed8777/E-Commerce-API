// importing mongoose to use connect method to link the database with mongoDB Compass
const mongoose = require('mongoose');

// creating connection function to export and call in main.js file
const connectDB = async (req, res)=>{
  try {
    // setting up the connection and passing the database link created in dotenv file through process.env
    const connection = await mongoose.connect(process.env.MONGO_URL);
    console.log('Database Is Connected')
  } catch (error) {
    console.log(error);
    // if there is an error we will exit the process to (ask about it)?
    process.exit(1);
  }
};

// Do not forget to export the function
module.exports = connectDB;