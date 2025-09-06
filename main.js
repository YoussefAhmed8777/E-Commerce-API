// importing packages, and anything else that will be used in the main app here
const express = require('express');
const dotenv = require('dotenv');

// configuring dotenv file (but why at first / top of app ?)
dotenv.config();

const connectDB = require('./config/db.config');
const path = require('path');
const AppError = require('./utilities/app-error.util');
const globalErrorHandler = require('./middlewares/error-handler.middleware');
const corsMiddleware = require('./middlewares/cors.middleware');

// initaiting express application
const app = express();

// setting up secure folder path for multer to upload
app.use('uploads', express.static(path.join(__dirname, 'uploads')));

// used to parse any request coming (make sure of it)
app.use(express.json());

// using the cors package to (ask about that)?
app.use(corsMiddleware);

// connecting to database through the function created in config file
connectDB();

// app routes
app.use('/api/user', require('./routes/user.routes'));
app.use('/api/product', require('./routes/product.routes'));
app.use('/api/purchase', require('./routes/purchase.routes'));
app.use('/api/category', require('./routes/category.routes'));
app.use('/api/sub-category', require('./routes/sub-category.routes'));
app.use('/api/sub-sub-category', require('./routes/sub-sub-category.routes'));
app.use('/api/faq', require('./routes/faq.routes'));
app.use('/api/order', require('./routes/order.routes'));
app.use('/api/cart', require('./routes/cart.routes'));
app.use('/api/testimonial', require('./routes/testimonial.routes'));

// Error-Handling
app.use((req, res, next)=>{
  next(new AppError(`Can not find ${req.originalUrl} on this server`));
});
app.use(globalErrorHandler);

// app connection to the server 
app.listen(process.env.PORT, ()=>{
  console.log('Server Is Up And Running');
});