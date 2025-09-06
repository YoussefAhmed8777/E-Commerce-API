const logger = require('./../utilities/logger.util');

module.exports = (error, req, res, next)=>{
  error.statusCode = error.statusCode || 500;
  error.status = error.status || 'error';
  logger.error(
    `Error Occurred [ 
      ${req.method} ${req.originalUrl} | ${error.message} | stack: ${error.stack} | user ${req.user?.id}
     ]`
  );
  if (process.env.NODE_ENV === 'development') {
    return res.status(error.statusCode).json({
      status: error.status,
      error: error,
      message: error.message,
      stack: error.stack
    })
  }
  return res.status(error.statusCode).json({
    status: error.status,
    message: error.message
  });
};