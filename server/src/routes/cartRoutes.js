const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const authenticate = require('../middleware/auth');

router.get('/', authenticate, cartController.getCart);
router.post('/add', authenticate, cartController.addItem);
router.post('/update', authenticate, cartController.updateQuantity);
router.post('/remove', authenticate, cartController.removeItem);
router.get('/count', authenticate, cartController.getCount);

module.exports = router;

