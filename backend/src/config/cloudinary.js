const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * Upload a file to Cloudinary
 * @param {string} filePath - Local file path or data URI
 * @param {object} options - Cloudinary upload options
 */
const uploadToCloudinary = async (filePath, options = {}) => {
  const result = await cloudinary.uploader.upload(filePath, {
    folder: 'bob-and-blossom',
    ...options,
  });
  return result;
};

/**
 * Delete a file from Cloudinary
 * @param {string} publicId - Cloudinary public ID
 * @param {string} resourceType - 'image' or 'video'
 */
const deleteFromCloudinary = async (publicId, resourceType = 'image') => {
  const result = await cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
  });
  return result;
};

module.exports = { cloudinary, uploadToCloudinary, deleteFromCloudinary };
