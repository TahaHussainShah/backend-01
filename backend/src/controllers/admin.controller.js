const jwt = require('jsonwebtoken');
const Admin = require('../models/admin.model');
const Product = require('../models/product.model');
const Order = require('../models/order.model');
const Customer = require('../models/customer.model');
const AppError = require('../utils/AppError');

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });

// POST /api/admin/login - Admin login
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return next(new AppError('Email and password required', 400));

    const admin = await Admin.findOne({ email }).select('+password');
    if (!admin || !(await admin.comparePassword(password))) {
      return next(new AppError('Invalid credentials', 401));
    }

    const token = signToken(admin._id);
    res.json({
      success: true,
      token,
      data: { id: admin._id, name: admin.name, email: admin.email, role: admin.role },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/admin/me
exports.getMe = async (req, res, next) => {
  res.json({ success: true, data: req.admin });
};

// GET /api/admin/dashboard
exports.getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalProducts,
      totalOrders,
      totalCustomers,
      revenueData,
      recentOrders,
      featuredProducts,
    ] = await Promise.all([
      Product.countDocuments(),
      Order.countDocuments(),
      Customer.countDocuments(),
      Order.aggregate([{ $group: { _id: null, total: { $sum: '$totalAmount' } } }]),
      Order.find().sort({ createdAt: -1 }).limit(8).select('orderNumber customer totalAmount status createdAt'),
      Product.find({ featured: true }).limit(6).select('name price images category'),
    ]);

    res.json({
      success: true,
      data: {
        totalProducts,
        totalOrders,
        totalCustomers,
        totalRevenue: revenueData[0]?.total || 0,
        recentOrders,
        featuredProducts,
      },
    });
  } catch (error) {
    next(error);
  }
};
