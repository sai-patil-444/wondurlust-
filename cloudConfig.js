const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET_KEY
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'WonderLust',
    allowedFormats: ["jpg", "jpeg", "png", "gif", "webp", "bmp", "tiff", "svg"],// supports promises as well
  },
});
 
module.exports ={
    storage,cloudinary
};