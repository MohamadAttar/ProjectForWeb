import React, { useState } from 'react';
import api from '../utils/api';

const ProductCard = ({ product, onAddToCart, onAddToFavorites }) => {
  const [message, setMessage] = useState('');

  const handleAddToCart = async () => {
    try {
      await api.post('/cart/add', {
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image
      });
      // Show temporary success message
      setMessage('Added to cart');
      setTimeout(() => setMessage(''), 2000);
      // Notify other components (Navbar) to refresh counts immediately
      window.dispatchEvent(new Event('cartUpdated'));
      if (onAddToCart) onAddToCart();
    } catch (error) {
      console.error('Error adding to cart:', error);
      setMessage('Failed to add to cart');
      setTimeout(() => setMessage(''), 2000);
    }
  };

  const handleAddToFavorites = async () => {
    try {
      await api.post('/favorites/add', {
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image
      });
      if (onAddToFavorites) onAddToFavorites();
    } catch (error) {
      console.error('Error adding to favorites:', error);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="fa-solid fa-star"></i>);
    }
    if (hasHalfStar) {
      stars.push(<i key="half" className="fa-solid fa-star-half-stroke"></i>);
    }
    for (let i = stars.length; i < 5; i++) {
      stars.push(<i key={i} className="fa-regular fa-star"></i>);
    }
    return stars;
  };

  return (
    <div className="card">
      <div className="small_card">
        <i className="fa-solid fa-heart" onClick={handleAddToFavorites}></i>
        <i className="fa-solid fa-share"></i>
      </div>

      <div className="image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="products_text">
        <h2>NIKE</h2>
        <p>{product.description}</p>
        <h3>${product.price}</h3>
        <div className="products_star">
          {renderStars(product.rating)}
        </div>
        <button className="btn" onClick={handleAddToCart}>Add To Cart</button>
        {message && <div style={{ color: message.startsWith('Added') ? 'green' : 'red', marginTop: '8px' }}>{message}</div>}
      </div>
    </div>
  );
};

export default ProductCard;

