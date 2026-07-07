const MarketData = require('../models/MarketData');

// @desc    Get market price trends
// @route   GET /api/market/trends
// @access  Public
const getMarketTrends = async (req, res) => {
  try {
    // In a real app we would aggregate MarketData from DB
    // For now we will return some insightful mock data structure
    
    // Check if we have real data, if not, send mock data
    const data = await MarketData.find().limit(5);
    
    if (data.length > 0) {
      return res.json({ data, source: 'database' });
    }

    res.json({
      source: 'mock',
      trends: [
        { crop: 'Tomatoes', status: 'increasing', percentage: '+15%', location: 'Global' },
        { crop: 'Wheat', status: 'stable', percentage: '+2%', location: 'Midwest' },
        { crop: 'Strawberries', status: 'decreasing', percentage: '-5%', location: 'West Coast' }
      ]
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get demand analysis
// @route   GET /api/market/demand
// @access  Public
const getMarketDemand = async (req, res) => {
  try {
    res.json({
      demand: [
        { crop: 'Organic Tomatoes', demandLevel: 'High', predictedNeed: '1500 kg' },
        { crop: 'Corn', demandLevel: 'Medium', predictedNeed: '5000 kg' }
      ]
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get market insights & recommendations
// @route   GET /api/market/insights
// @access  Public
const getMarketInsights = async (req, res) => {
  try {
    res.json({
      insights: [
        "Tomato prices are expected to rise by 15% next month due to high demand.",
        "Consider planting more Wheat, as local reserves are depleting.",
        "Organic produce is seeing a 20% premium in urban markets."
      ]
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getMarketTrends,
  getMarketDemand,
  getMarketInsights
};
