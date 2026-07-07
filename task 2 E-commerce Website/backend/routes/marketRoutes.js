const express = require('express');
const router = express.Router();
const { getMarketTrends, getMarketDemand, getMarketInsights } = require('../controllers/marketController');

router.get('/trends', getMarketTrends);
router.get('/demand', getMarketDemand);
router.get('/insights', getMarketInsights);

module.exports = router;
