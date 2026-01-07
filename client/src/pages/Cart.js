import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../utils/api';
import '../styles/index.css';
import '../styles/cart.css';

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const response = await api.get('/cart');
      setCart(response.data.cart || []);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, change) => {
    try {
      await api.post('/cart/update', { productId, change });
      fetchCart();
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      await api.post('/cart/remove', { productId });
      fetchCart();
    } catch (error) {
      console.error('Error removing item:', error);
    }
  };

  const calculateTotals = () => {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discount = subtotal > 300 ? subtotal * 0.05 : 0;
    const total = subtotal - discount;
    return { subtotal, discount, total };
  };

  const checkout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    alert('Checkout functionality coming soon!');
  };

  const { subtotal, discount, total } = calculateTotals();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <section>
        <Navbar />
        <div className="cart-container">
          <h1>Your Shopping Cart</h1>
          
          <div className="cart-items">
            {cart.length === 0 ? (
              <div className="empty-cart">
                <i className="fa-solid fa-shopping-cart"></i>
                <p>Your cart is empty</p>
              </div>
            ) : (
              cart.map(item => (
                <div key={item.productId} className="cart-item" data-id={item.productId}>
                  <img src={item.image} alt={item.name} />
                  <div className="item-details">
                    <div className="item-name">{item.name}</div>
                    <div className="item-price">${item.price.toFixed(2)}</div>
                  </div>
                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.productId, -1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.productId, 1)}>+</button>
                  </div>
                  <button className="remove-item" onClick={() => removeFromCart(item.productId)}>
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="cart-summary">
            <div className="subtotal">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="discount">
                <span>Discount (5%):</span>
                <span>-${discount.toFixed(2)}</span>
              </div>
            )}
            <div className="total">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="checkout-btn" onClick={checkout}>Proceed to Checkout</button>
            <button className="continue-shopping" onClick={() => navigate('/homepage#Products')}>
              Continue Shopping
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Cart;

