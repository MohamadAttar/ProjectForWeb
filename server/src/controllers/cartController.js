const Cart = require('../models/Cart');

const getCart = async (req, res) => {
  try {
    const cart = await Cart.getByUserId(req.user.id);
    res.json({ cart: cart.map(item => ({
      productId: item.productId,
      name: item.name,
      price: parseFloat(item.price),
      image: item.image,
      quantity: item.quantity
    })) });
  } catch (error) {
    console.error('Get cart error:', error);
    res.status(500).json({ error: 'Failed to get cart' });
  }
};

const addItem = async (req, res) => {
  try {
    const { productId, name, price, image } = req.body;
    await Cart.addItem(req.user.id, productId, name, price, image);
    res.json({ success: true });
  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({ error: 'Failed to add item to cart' });
  }
};

const updateQuantity = async (req, res) => {
  try {
    const { productId, change } = req.body;
    await Cart.updateQuantity(req.user.id, productId, parseInt(change));
    res.json({ success: true });
  } catch (error) {
    console.error('Update quantity error:', error);
    res.status(500).json({ error: 'Failed to update quantity' });
  }
};

const removeItem = async (req, res) => {
  try {
    const { productId } = req.body;
    await Cart.removeItem(req.user.id, productId);
    res.json({ success: true });
  } catch (error) {
    console.error('Remove item error:', error);
    res.status(500).json({ error: 'Failed to remove item' });
  }
};

const getCount = async (req, res) => {
  try {
    const count = await Cart.getCount(req.user.id);
    res.json({ count });
  } catch (error) {
    console.error('Get cart count error:', error);
    res.status(500).json({ error: 'Failed to get cart count' });
  }
};

module.exports = {
  getCart,
  addItem,
  updateQuantity,
  removeItem,
  getCount
};

