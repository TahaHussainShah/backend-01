const multer = require('multer');
const { uploadToCloudinary, deleteFromCloudinary } = require('../config/cloudinary');
const AppError = require('../utils/AppError');

// Use memory storage for multer
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/quicktime', 'video/webm'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new AppError('Invalid file type. Only images and videos allowed.', 400));
    }
  },
});

// POST /api/upload/image
exports.uploadImage = [
  upload.single('image'),
  async (req, res, next) => {
    try {
      if (!req.file) return next(new AppError('No file uploaded', 400));

      // Convert buffer to base64 data URI
      const b64 = Buffer.from(req.file.buffer).toString('base64');
      const dataURI = `data:${req.file.mimetype};base64,${b64}`;

      const result = await uploadToCloudinary(dataURI, {
        folder: 'bob-and-blossom/products',
        transformation: [{ quality: 'auto', fetch_format: 'auto' }],
      });

      res.json({
        success: true,
        data: { url: result.secure_url, publicId: result.public_id },
      });
    } catch (error) {
      next(error);
    }
  },
];

// POST /api/upload/images (multiple)
exports.uploadImages = [
  upload.array('images', 10),
  async (req, res, next) => {
    try {
      if (!req.files || req.files.length === 0) return next(new AppError('No files uploaded', 400));

      const uploadPromises = req.files.map((file) => {
        const b64 = Buffer.from(file.buffer).toString('base64');
        const dataURI = `data:${file.mimetype};base64,${b64}`;
        return uploadToCloudinary(dataURI, {
          folder: 'bob-and-blossom/products',
          transformation: [{ quality: 'auto', fetch_format: 'auto' }],
        });
      });

      const results = await Promise.all(uploadPromises);
      const data = results.map((r) => ({ url: r.secure_url, publicId: r.public_id }));

      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  },
];

// POST /api/upload/video
exports.uploadVideo = [
  upload.single('video'),
  async (req, res, next) => {
    try {
      if (!req.file) return next(new AppError('No file uploaded', 400));

      const b64 = Buffer.from(req.file.buffer).toString('base64');
      const dataURI = `data:${req.file.mimetype};base64,${b64}`;

      const result = await uploadToCloudinary(dataURI, {
        folder: 'bob-and-blossom/videos',
        resource_type: 'video',
      });

      res.json({
        success: true,
        data: { url: result.secure_url, publicId: result.public_id },
      });
    } catch (error) {
      next(error);
    }
  },
];

// DELETE /api/upload/:publicId
exports.deleteMedia = async (req, res, next) => {
  try {
    const { publicId } = req.params;
    const { type = 'image' } = req.query;
    await deleteFromCloudinary(publicId, type);
    res.json({ success: true, message: 'Media deleted successfully' });
  } catch (error) {
    next(error);
  }
};
