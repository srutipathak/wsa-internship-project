//connect Node.js with cloudinary
//cloudinary is a cloud-based image and video management service 
// that provides an easy-to-use API for uploading, storing, manipulating media files. 
// allows developers to integrate media management capabilities into their applications 
// without having to worry about the underlying infrastructure.

//cloudinary configuration
const cloudinary = require('cloudinary').v2;

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

module.exports = cloudinary;

