require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/database');
const Admin = require('../models/admin.model');
const Product = require('../models/product.model');
const Settings = require('../models/settings.model');

const seedData = async () => {
  await connectDB();
  console.log('🌱 Seeding database...');

  // Create admin
  const existingAdmin = await Admin.findOne({ email: process.env.ADMIN_EMAIL || 'admin@bobandblossom.pk' });
  if (!existingAdmin) {
    await Admin.create({
      name: 'Bob & Blossom Admin',
      email: process.env.ADMIN_EMAIL || 'admin@bobandblossom.pk',
      password: process.env.ADMIN_PASSWORD || 'Admin@123',
      role: 'super-admin',
    });
    console.log('✅ Admin created');
  }

  // Create default settings
  const existingSettings = await Settings.findOne({ key: 'global' });
  if (!existingSettings) {
    await Settings.create({
      key: 'global',
      whatsappNumber: '+923001234567',
      brandName: 'Bob & Blossom',
      tagline: 'Dress Your Little Stars in Magic ✨',
    });
    console.log('✅ Default settings created');
  }

  // Seed sample products
  const count = await Product.countDocuments();
  if (count === 0) {
    const sampleProducts = [
      {
        name: 'Bridal Lehenga Choli - Rose Gold',
        description: 'Exquisite rose gold lehenga choli perfect for little brides at Barat ceremonies. Crafted with premium silk and intricate zari work, this outfit features a fully embroidered bodice, flared lehenga with heavy border, and matching dupatta.',
        price: 8500,
        originalPrice: 10000,
        category: 'barat',
        sizes: ['2-3Y', '3-4Y', '4-5Y', '5-6Y', '6-7Y', '7-8Y'],
        colors: [
          { name: 'Rose Gold', hex: '#B76E79' },
          { name: 'Ivory', hex: '#FFFFF0' },
          { name: 'Coral', hex: '#FF6B6B' },
        ],
        images: [
          { url: 'https://placehold.co/600x800/f9d4d4/8B4367?text=Rose+Gold+Lehenga', alt: 'Rose Gold Lehenga Front' },
          { url: 'https://placehold.co/600x800/f9d4d4/8B4367?text=Lehenga+Side', alt: 'Rose Gold Lehenga Side' },
        ],
        featured: true,
        tags: ['barat', 'lehenga', 'embroidered', 'silk'],
      },
      {
        name: 'Mehndi Sharara Set - Lime Green',
        description: 'Vibrant lime green sharara set designed for Mehndi celebrations. Features a heavily embellished short kurti with mirror work and a flowy sharara with gota patti border. Comes with a matching chunni.',
        price: 6500,
        originalPrice: 8000,
        category: 'mehndi',
        sizes: ['3-4Y', '4-5Y', '5-6Y', '6-7Y', '7-8Y', '8-9Y'],
        colors: [
          { name: 'Lime Green', hex: '#7BC67E' },
          { name: 'Mustard', hex: '#FFCF40' },
          { name: 'Pink', hex: '#FF69B4' },
        ],
        images: [
          { url: 'https://placehold.co/600x800/d4f9d4/2D6A4F?text=Mehndi+Sharara', alt: 'Mehndi Sharara Front' },
          { url: 'https://placehold.co/600x800/d4f9d4/2D6A4F?text=Sharara+Detail', alt: 'Sharara Detail' },
        ],
        featured: true,
        tags: ['mehndi', 'sharara', 'mirror-work', 'gota'],
      },
      {
        name: 'Party Wear Frock - Princess Collection',
        description: 'Dreamy princess frock for parties and special occasions. Features a fitted bodice with pearl embellishments and a puffed tulle skirt. Available in multiple colors.',
        price: 4500,
        category: 'party-wear',
        sizes: ['1-2Y', '2-3Y', '3-4Y', '4-5Y', '5-6Y'],
        colors: [
          { name: 'Baby Pink', hex: '#FFB6C1' },
          { name: 'Lavender', hex: '#E6E6FA' },
          { name: 'Sky Blue', hex: '#87CEEB' },
        ],
        images: [
          { url: 'https://placehold.co/600x800/ffd4e8/8B1A4A?text=Princess+Frock', alt: 'Princess Frock' },
        ],
        featured: true,
        tags: ['party', 'frock', 'princess', 'tulle'],
      },
      {
        name: 'Formal Anarkali Suit - Navy Blue',
        description: 'Elegant navy blue anarkali suit for formal events and family gatherings. Adorned with silver thread embroidery and sequin work throughout.',
        price: 7200,
        originalPrice: 9000,
        category: 'formal',
        sizes: ['4-5Y', '5-6Y', '6-7Y', '7-8Y', '8-9Y', '9-10Y'],
        colors: [
          { name: 'Navy Blue', hex: '#000080' },
          { name: 'Maroon', hex: '#800000' },
          { name: 'Forest Green', hex: '#228B22' },
        ],
        images: [
          { url: 'https://placehold.co/600x800/d4d4f9/1A1A8B?text=Anarkali+Suit', alt: 'Navy Anarkali' },
        ],
        featured: false,
        tags: ['formal', 'anarkali', 'embroidery', 'sequin'],
      },
      {
        name: 'Barat Ghagra Choli - Red & Gold',
        description: 'Stunning red and gold ghagra choli set for the little ones at barat. Features a heavily embroidered blouse with golden work, full ghagra with floral motifs, and a sheer net dupatta.',
        price: 9500,
        category: 'barat',
        sizes: ['3-4Y', '4-5Y', '5-6Y', '6-7Y', '7-8Y', '8-9Y', '9-10Y'],
        colors: [
          { name: 'Red & Gold', hex: '#CC0000' },
          { name: 'Magenta & Gold', hex: '#FF00FF' },
          { name: 'Royal Blue & Gold', hex: '#4169E1' },
        ],
        images: [
          { url: 'https://placehold.co/600x800/f9d4d4/8B0000?text=Ghagra+Choli', alt: 'Red Gold Ghagra' },
        ],
        featured: true,
        tags: ['barat', 'ghagra', 'embroidered', 'gold-work'],
      },
      {
        name: 'Casual Lawn Suit - Floral Print',
        description: 'Comfortable and stylish casual lawn suit perfect for everyday wear and casual outings. Features a cute floral print with contrast piping.',
        price: 2800,
        category: 'casual',
        sizes: ['1-2Y', '2-3Y', '3-4Y', '4-5Y', '5-6Y', '6-7Y'],
        colors: [
          { name: 'Peach', hex: '#FFCBA4' },
          { name: 'Mint', hex: '#98FF98' },
          { name: 'White', hex: '#FFFFFF' },
        ],
        images: [
          { url: 'https://placehold.co/600x800/fff9d4/6B5200?text=Casual+Suit', alt: 'Casual Lawn Suit' },
        ],
        featured: false,
        tags: ['casual', 'lawn', 'floral', 'everyday'],
      },
    ];

    await Product.insertMany(sampleProducts);
    console.log(`✅ ${sampleProducts.length} sample products created`);
  }

  console.log('\n🌸 Database seeded successfully!');
  console.log(`📧 Admin Email: ${process.env.ADMIN_EMAIL || 'admin@bobandblossom.pk'}`);
  console.log(`🔑 Admin Password: ${process.env.ADMIN_PASSWORD || 'Admin@123'}`);
  process.exit(0);
};

seedData().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
