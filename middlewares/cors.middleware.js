const cors = require('cors');
const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') || [];

const corsOptions = {
  origin: function(origin, callback){
    if(!origin){
      return callback(null, true); //allows server to server or postman
    }
    if(allowedOrigins.includes(origin)){
      return callback(null, true);
    }else{
      callback(new Error('CORS POLICY: Origin Is Not Allowed'));
    }
  },
  Credentials:true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

module.exports = cors(corsOptions);