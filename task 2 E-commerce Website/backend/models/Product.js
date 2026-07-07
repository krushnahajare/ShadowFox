const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a product name'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Please configure a price']
  },
  originalPrice: {
    type: Number
  },
  brand: {
    type: String
  },
  rating: {
    type: Number,
    default: 4.2
  },
  ratingCount: {
    type: Number,
    default: 10
  },
  sizes: {
    type: [String],
    default: ['10 gms']
  },
  quantity: {
    type: Number,
    required: [true, 'Please add available quantity']
  },
  image: {
    type: String, // Path to image
    default: 'no-photo.jpg'
  },
  category: {
    type: String,
    required: [true, 'Please add a category']
  },
  farmer: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', ProductSchema);
