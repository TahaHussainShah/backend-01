const mongoose = require('mongoose');
const slugify = require('slugify');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [100, 'Product name cannot exceed 100 characters'],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    originalPrice: {
      type: Number,
      min: [0, 'Original price cannot be negative'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['mehndi', 'barat', 'party-wear', 'formal', 'casual', 'lehenga-choli', 'other'],
    },
    sizes: [{
      type: String,
      enum: ['1-2Y','2-3Y','3-4Y','4-5Y','5-6Y','6-7Y','7-8Y','8-9Y','9-10Y','10-11Y','11-12Y','XS','S','M','L','XL'],
    }],
    colors: [{
      name: { type: String, required: true },
      hex: { type: String, required: true },
    }],
    images: [{
      url: { type: String, required: true },
      publicId: { type: String },
      alt: { type: String },
    }],
    video: {
      url: { type: String },
      publicId: { type: String },
    },
    featured: { type: Boolean, default: false },
    inStock: { type: Boolean, default: true },
    tags: [String],
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// ── Generate/update slug whenever name changes ──
productSchema.pre('save', async function (next) {
  if (this.isModified('name') || !this.slug) {
    let baseSlug = slugify(this.name, { lower: true, strict: true });
    let slug = baseSlug;
    let counter = 1;
    // Ensure uniqueness
    while (await mongoose.model('Product').findOne({ slug, _id: { $ne: this._id } })) {
      slug = `${baseSlug}-${counter++}`;
    }
    this.slug = slug;
  }
  next();
});

// ── Also update slug on findOneAndUpdate (admin product edit) ──
productSchema.pre('findOneAndUpdate', async function (next) {
  const update = this.getUpdate();
  if (update && update.name) {
    let baseSlug = slugify(update.name, { lower: true, strict: true });
    let slug = baseSlug;
    let counter = 1;
    const docId = this.getQuery()._id;
    while (await mongoose.model('Product').findOne({ slug, _id: { $ne: docId } })) {
      slug = `${baseSlug}-${counter++}`;
    }
    update.slug = slug;
    this.setUpdate(update);
  }
  next();
});

productSchema.virtual('discountPercent').get(function () {
  if (this.originalPrice && this.originalPrice > this.price) {
    return Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100);
  }
  return 0;
});

productSchema.index({ name: 'text', description: 'text', tags: 'text' });
productSchema.index({ category: 1, featured: 1 });
productSchema.index({ price: 1 });

module.exports = mongoose.model('Product', productSchema);
