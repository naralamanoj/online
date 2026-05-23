const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '../../.env') });

const User = require('../models/User');
const Product = require('../models/Product');
const Category = require('../models/Category');
const Review = require('../models/Review');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Wishlist = require('../models/Wishlist');
const Notification = require('../models/Notification');
const ActivityLog = require('../models/ActivityLog');

const { seedCategories, seedProducts } = require('./seedData');

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/shopverse';
    console.log(`Connecting to MongoDB at: ${mongoUri}`);
    await mongoose.connect(mongoUri);

    console.log('Clearing existing database collections...');
    await User.deleteMany();
    await Product.deleteMany();
    await Category.deleteMany();
    await Review.deleteMany();
    await Order.deleteMany();
    await Cart.deleteMany();
    await Wishlist.deleteMany();
    await Notification.deleteMany();
    await ActivityLog.deleteMany();

    console.log('Seeding Users...');
    // Create Admin User
    const admin = await User.create({
      name: 'ShopVerse Admin',
      email: 'admin@shopverse.com',
      password: 'adminpassword123',
      role: 'admin',
      isVerified: true
    });

    // Create Seller User
    const seller = await User.create({
      name: 'ElectroPro Seller',
      email: 'seller@shopverse.com',
      password: 'sellerpassword123',
      role: 'seller',
      isVerified: true
    });

    // Create Customer User
    const customer = await User.create({
      name: 'John Doe',
      email: 'john@gmail.com',
      password: 'johnpassword123',
      role: 'customer',
      isVerified: true,
      phone: '1234567890',
      addresses: [{
        street: '123 Broadway Ave',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA',
        isDefault: true
      }]
    });

    // Create Cart and Wishlist for customer
    await Cart.create({ user: customer._id, items: [] });
    await Wishlist.create({ user: customer._id, products: [] });

    console.log('Seeding Categories...');
    const categoryMapping = {};
    for (const cat of seedCategories) {
      const categoryDoc = await Category.create(cat);
      categoryMapping[cat.name] = categoryDoc._id;
    }

    console.log('Seeding Products...');
    const productDocs = [];
    for (let i = 0; i < seedProducts.length; i++) {
      const prod = seedProducts[i];
      // Map category name to ID from our mapping
      const catName = prod.category || 'Electronics';
      const categoryId = categoryMapping[catName];

      const productDoc = await Product.create({
        ...prod,
        category: categoryId,
        seller: seller._id
      });
      productDocs.push(productDoc);
    }

    console.log('Seeding Reviews & Recalculating Product Ratings...');
    // Create some review logs
    const reviews = [
      {
        user: customer._id,
        rating: 5,
        title: 'Absolutely incredible!',
        comment: 'Amazing sound isolation and high premium build quality. Highly recommend it!',
      },
      {
        user: customer._id,
        rating: 4,
        title: 'Very solid product',
        comment: 'Clean look, simple touch dimming, and warm light. A bit smaller than expected.',
      }
    ];

    // Add review 1 to product 1
    const review1 = await Review.create({
      ...reviews[0],
      product: productDocs[0]._id, // AeroSound
      isVerified: true
    });

    // Add review 2 to product 3
    const review2 = await Review.create({
      ...reviews[1],
      product: productDocs[3]._id, // Walnut desk lamp
      isVerified: true
    });

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error(`Database seeding failed: ${error.message}`);
    console.error(error.stack);
    process.exit(1);
  }
};

seedDatabase();
