const AppError = require('../utils/AppError');

module.exports = (req, res, next) => {
  next(new AppError(`Cannot ${req.method} ${req.originalUrl}`, 404));
};
