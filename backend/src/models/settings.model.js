const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, required: true },
    whatsappNumber: { type: String, default: '+923001234567' },
    heroVideo: {
      url: String,
      publicId: String,
    },
    featuredVideo: {
      url: String,
      publicId: String,
    },
    showcaseVideos: [{
      url: String,
      publicId: String,
      title: String,
    }],
    brandName: { type: String, default: 'Bob & Blossom' },
    tagline: { type: String, default: 'Dress Your Little Stars in Magic ✨' },
    instagramUrl: String,
    facebookUrl: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Settings', settingsSchema);
