const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');
const MarketData = require('./models/MarketData');

dotenv.config();

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for Seeding...');

    // Clear everything so we start fresh
    await Product.deleteMany();
    await User.deleteMany();
    await MarketData.deleteMany();

    // 1. Create Farmers
    const farmer1 = await User.create({
      name: 'TAPAS Industries',
      email: 'tapas@agri.com',
      password: 'password123',
      role: 'farmer'
    });
    const farmer2 = await User.create({
      name: 'FMC India',
      email: 'fmc@agri.com',
      password: 'password123',
      role: 'farmer'
    });
    const farmer3 = await User.create({
      name: 'Bayer CropScience',
      email: 'bayer@agri.com',
      password: 'password123',
      role: 'farmer'
    });
    const farmer4 = await User.create({
      name: 'VNR Seeds',
      email: 'vnr@seeds.com',
      password: 'password123',
      role: 'farmer'
    });
    const farmer5 = await User.create({
      name: 'Katyayani Organics',
      email: 'katyayani@organics.com',
      password: 'password123',
      role: 'farmer'
    });

    console.log('Created Farmers/Brands');

    // 2. Add BigHaat Products (representing the ones in the screenshots)
    const products = [
      {
        name: 'TAPAS Vitalnject Plant Growth Regulator - Fruit & Flowering Booster',
        price: 179,
        originalPrice: 240,
        quantity: 1500,
        category: 'Crop Nutrition',
        brand: 'Tapas',
        rating: 4.4,
        ratingCount: 803,
        sizes: ['10 gms', '50 gms', '100 gms'],
        image: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&w=500&q=60', // Representative growth regulator / bottle image
        farmer: farmer1._id
      },
      {
        name: 'Coragen Insecticide - Chlorantraniliprole 18.5% SC',
        price: 312,
        originalPrice: 495,
        quantity: 900,
        category: 'Crop Protection',
        brand: 'FMC',
        rating: 4.2,
        ratingCount: 642,
        sizes: ['10 ml', '50 ml', '100 ml'],
        image: 'https://images.unsplash.com/photo-1587334206501-7b7f05115444?auto=format&fit=crop&w=500&q=60',
        farmer: farmer2._id
      },
      {
        name: 'Bayer Roundup Herbicide - Glyphosate 41% SL',
        price: 349,
        originalPrice: 498,
        quantity: 2000,
        category: 'Crop Protection',
        brand: 'Bayer',
        rating: 4.3,
        ratingCount: 664,
        sizes: ['100 ml', '250 ml', '500 ml'],
        image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=500&q=60',
        farmer: farmer3._id
      },
      {
        name: 'VNR 212 Brinjal Seeds - F1 Hybrid, High Yield & Premium Quality',
        price: 179,
        originalPrice: 240,
        quantity: 3000,
        category: 'Seeds',
        brand: 'VNR',
        rating: 4.2,
        ratingCount: 53,
        sizes: ['10 gms', '50 gms'],
        image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=500&q=60',
        farmer: farmer4._id
      },
      {
        name: 'Katyayani Activated Humic Acid and Fulvic Acid 98% Soil Conditioner',
        price: 122,
        originalPrice: 312,
        quantity: 1200,
        category: 'Crop Nutrition',
        brand: 'Katyayani Organics',
        rating: 4.3,
        ratingCount: 686,
        sizes: ['50 gms', '100 gms', '250 gms'],
        image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=500&q=60',
        farmer: farmer5._id
      },
      {
        name: 'VNR Krish Cucumber Seeds - F1 Hybrid & High Yield Variety',
        price: 349,
        originalPrice: 480,
        quantity: 2500,
        category: 'Seeds',
        brand: 'VNR',
        rating: 4.3,
        ratingCount: 155,
        sizes: ['10 gms', '50 gms'],
        image: 'https://images.unsplash.com/photo-1604928141064-207cea6f571f?auto=format&fit=crop&w=500&q=60',
        farmer: farmer4._id
      },
      {
        name: 'VNR Katahi Improved Bitter Gourd Seeds - Dark Green, High Yielding',
        price: 122,
        originalPrice: 212,
        quantity: 1800,
        category: 'Seeds',
        brand: 'VNR',
        rating: 4.4,
        ratingCount: 97,
        sizes: ['50 gms', '100 gms'],
        image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=500&q=60',
        farmer: farmer4._id
      },
      {
        name: 'Dr Enterprise Paddy Safety Shoes - Long PVC Boots, Anti-Slip',
        price: 1599,
        originalPrice: 2999,
        quantity: 400,
        category: 'Equipments',
        brand: 'DR ENTERPRISES',
        rating: 4.4,
        ratingCount: 9,
        sizes: ['5UK / B38', '6UK / B39', '7UK / B40', '8UK / B41'],
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=60',
        farmer: farmer1._id
      },
      {
        name: 'Bharat 2 In 1 Hand Weeder - Durable Manual Garden Tool',
        price: 485,
        originalPrice: 599,
        quantity: 600,
        category: 'Equipments',
        brand: 'Bharat Agrotech',
        rating: 4.2,
        ratingCount: 31,
        sizes: ['1 unit'],
        image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=500&q=60',
        farmer: farmer1._id
      },
      {
        name: 'Siddhi Inline Drip 1000M - Dripper Spacing for Easy Watering',
        price: 3440,
        originalPrice: 3999,
        quantity: 150,
        category: 'Equipments',
        brand: 'SIDDHI VINAYAK ENTERPRISES',
        rating: 4.3,
        ratingCount: 39,
        sizes: ['16 mm, 4 lph', '16 mm, 2 lph'],
        image: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&w=500&q=60',
        farmer: farmer1._id
      },
      {
        name: 'Tapas Kiran Mulching Sheet 1M - Prevent Weeds for Better Crops',
        price: 2330,
        originalPrice: 2999,
        quantity: 200,
        category: 'Equipments',
        brand: 'ANIL PACKAGING',
        rating: 4.2,
        ratingCount: 59,
        sizes: ['20 microns', '25 microns', '30 microns'],
        image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=500&q=60',
        farmer: farmer1._id
      }
    ];

    await Product.insertMany(products);
    console.log(`Added ${products.length} diverse products.`);

    // 3. Add Analytics Data matching the new crops
    const trends = [
      { crop: 'Cucumber Seeds', priceHistory: [320, 335, 349], location: 'Maharashtra' },
      { crop: 'Brinjal Seeds', priceHistory: [190, 185, 179], location: 'Karnataka' },
      { crop: 'Insecticides', priceHistory: [300, 305, 312], location: 'Punjab' },
      { crop: 'Growth Regulator', priceHistory: [160, 170, 179], location: 'Gujarat' }
    ];

    await MarketData.insertMany(trends);
    console.log('Added Market Trend Data.');

    console.log('SUCCESS! Database has been re-seeded with entirely new data!');
    process.exit(0);
  } catch (error) {
    console.error('Failed to seed DB:', error);
    process.exit(1);
  }
};

seedDB();
