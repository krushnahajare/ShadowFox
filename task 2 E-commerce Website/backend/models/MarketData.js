const mongoose = require('mongoose');

const MarketDataSchema = new mongoose.Schema({
  crop: {
    type: String,
    required: true
  },
  priceHistory: {
    type: [Number],
    required: true
  },
  location: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('MarketData', MarketDataSchema);
