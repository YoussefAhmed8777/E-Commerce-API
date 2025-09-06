const multer = require('multer');
const path = require('path');

// setting the type of files to be uploaded
const fileFilter = (req, file, cb)=>{
  const extension = path.extname(file.originalname).toLowerCase();
  const allowedExtensions = ['.jpg', '.jpeg', '.png', '.webp'];
  if (!allowedExtensions.includes(extension)) {
    return cb(new Error('Only Images Allowed For Upload (.jpg, .jpeg, .png, .webp)'), false);
  }
  cb(null, true);
};

// where to store uploaded files
const storage = multer.diskStorage({
  destination:(req, file, cb)=>{
    cb(null, 'uploads');
  },
  filename:(req, file, cb)=>{
    cb(null, `${Date.now()}_${file.originalname}`);
  },
});

// set the max size of the image uploaded
const MB = 1024 * 1024;
const upload = multer({
  storage,
  fileFilter,
  limits:{fileSize:2*MB},
});

module.exports = upload;