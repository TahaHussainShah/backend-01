const Settings = require('../models/settings.model');

const SETTINGS_KEY = 'global';

// GET /api/settings
exports.getSettings = async (req, res, next) => {
  try {
    let settings = await Settings.findOne({ key: SETTINGS_KEY });
    if (!settings) {
      // Create default settings
      settings = await Settings.create({ key: SETTINGS_KEY });
    }
    res.json({ success: true, data: settings });
  } catch (error) {
    next(error);
  }
};

// PUT /api/settings (Admin)
exports.updateSettings = async (req, res, next) => {
  try {
    const settings = await Settings.findOneAndUpdate(
      { key: SETTINGS_KEY },
      { $set: req.body },
      { new: true, upsert: true, runValidators: true }
    );
    res.json({ success: true, data: settings });
  } catch (error) {
    next(error);
  }
};
