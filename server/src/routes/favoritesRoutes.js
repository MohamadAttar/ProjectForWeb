const express = require('express');
const router = express.Router();
const favoritesController = require('../controllers/favoritesController');
const authenticate = require('../middleware/auth');

router.post('/add', authenticate, favoritesController.addItem);
router.get('/count', authenticate, favoritesController.getCount);

module.exports = router;

