const Favorite = require('../models/Favorite');

const addItem = async (req, res) => {
  try {
    const { productId, name, price, image } = req.body;
    await Favorite.addItem(req.user.id, productId, name, price, image);
    res.json({ success: true });
  } catch (error) {
    console.error('Add to favorites error:', error);
    res.status(500).json({ error: 'Failed to add item to favorites' });
  }
};

const getCount = async (req, res) => {
  try {
    const count = await Favorite.getCount(req.user.id);
    res.json({ count });
  } catch (error) {
    console.error('Get favorites count error:', error);
    res.status(500).json({ error: 'Failed to get favorites count' });
  }
};

module.exports = {
  addItem,
  getCount
};

