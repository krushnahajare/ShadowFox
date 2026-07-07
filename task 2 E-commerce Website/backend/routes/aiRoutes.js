const express = require('express');
const router = express.Router();
const { detectDisease, upload } = require('../controllers/aiController');

// Multer middleware handles the 'image' field in the form-data
router.post('/detect', upload.single('image'), detectDisease);

module.exports = router;
