const express = require('express');
const router = express.Router();
const { getProducts, addProduct } = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const { upload } = require('../controllers/aiController'); // Reuse multer config

router.get('/', getProducts);
router.post('/', protect, authorize('farmer', 'admin'), upload.single('image'), addProduct);

module.exports = router;
