const express = require('express');
const router = express.Router();
const scanController = require('../controllers/scanController');
// Example routes
router.get('/health', (req, res) => {
  res.json({ success: true, message: 'Server is healthy' });
});

router.post('/scan', scanController.scan);

module.exports = router;
