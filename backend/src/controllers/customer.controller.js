const Customer = require('../models/customer.model');
const AppError = require('../utils/AppError');

// GET /api/customers/lookup?email=xxx (autofill)
exports.lookupByEmail = async (req, res, next) => {
  try {
    const { email } = req.query;
    if (!email) return next(new AppError('Email is required', 400));

    const customer = await Customer.findOne({ email: email.toLowerCase() });
    if (!customer) return res.json({ success: true, data: null });

    // Return only the most recent address + basic info
    const lastAddress = customer.addresses[customer.addresses.length - 1];
    res.json({
      success: true,
      data: {
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        city: lastAddress?.city,
        address: lastAddress?.address,
        postalCode: lastAddress?.postalCode,
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/customers (Admin)
exports.getAllCustomers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const [customers, total] = await Promise.all([
      Customer.find().sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Customer.countDocuments(),
    ]);

    res.json({
      success: true,
      data: customers,
      pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / Number(limit)) },
    });
  } catch (error) {
    next(error);
  }
};
