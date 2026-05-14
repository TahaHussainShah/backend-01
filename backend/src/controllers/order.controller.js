const Order = require('../models/order.model');
const Customer = require('../models/customer.model');
const AppError = require('../utils/AppError');

// POST /api/orders
exports.createOrder = async (req, res, next) => {
  try {
    const { customer, items, totalAmount } = req.body;

    // Create the order
    const order = await Order.create({ customer, items, totalAmount });

    // Upsert customer profile for autofill
    await Customer.findOneAndUpdate(
      { email: customer.email },
      {
        $set: {
          name: customer.name,
          phone: customer.phone,
        },
        $push: {
          addresses: {
            city: customer.city,
            address: customer.address,
            postalCode: customer.postalCode,
          },
        },
        $inc: { totalOrders: 1, totalSpent: totalAmount },
      },
      { upsert: true, new: true }
    );

    res.status(201).json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

// GET /api/orders (Admin)
exports.getAllOrders = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const query = status ? { status } : {};
    const skip = (Number(page) - 1) * Number(limit);

    const [orders, total] = await Promise.all([
      Order.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).populate('items.product', 'name images'),
      Order.countDocuments(query),
    ]);

    res.json({
      success: true,
      data: orders,
      pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / Number(limit)) },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/orders/:id
exports.getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.product', 'name images price');
    if (!order) return next(new AppError('Order not found', 404));
    res.json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/orders/:id/status (Admin)
exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!order) return next(new AppError('Order not found', 404));
    res.json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

// GET /api/orders/stats (Admin)
exports.getOrderStats = async (req, res, next) => {
  try {
    const [totalOrders, totalRevenue, recentOrders, statusBreakdown] = await Promise.all([
      Order.countDocuments(),
      Order.aggregate([{ $group: { _id: null, total: { $sum: '$totalAmount' } } }]),
      Order.find().sort({ createdAt: -1 }).limit(5).select('orderNumber customer totalAmount status createdAt'),
      Order.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    ]);

    res.json({
      success: true,
      data: {
        totalOrders,
        totalRevenue: totalRevenue[0]?.total || 0,
        recentOrders,
        statusBreakdown,
      },
    });
  } catch (error) {
    next(error);
  }
};
