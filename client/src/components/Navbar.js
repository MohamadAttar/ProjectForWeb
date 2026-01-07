import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const Navbar = () => {
  const [cartCount, setCartCount] = useState(0);
  const [favCount, setFavCount] = useState(0);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const cartResponse = await api.get('/cart/count');
        setCartCount(cartResponse.data.count || 0);
        
        const favResponse = await api.get('/favorites/count');
        setFavCount(favResponse.data.count || 0);
      } catch (error) {
        console.error('Error fetching counts:', error);
      }
    };

    fetchCounts();

    // Refresh counts periodically
    const interval = setInterval(fetchCounts, 2000);

    // Listen for manual updates (e.g., when an item is added) and refresh immediately
    const handleCartUpdated = () => fetchCounts();
    window.addEventListener('cartUpdated', handleCartUpdated);

    return () => {
      clearInterval(interval);
      window.removeEventListener('cartUpdated', handleCartUpdated);
    };
  }, []);

  return (
    <nav>
      <div className="logo">
        <h1>Shoe<span>s</span></h1>
      </div>

      <ul>
        <li><a href="#Home">Home</a></li>
        <li><a href="#Products">Products</a></li>
        <li><a href="#About">About</a></li>
        <li><a href="#Review">Review</a></li>
        <li><a href="#Servises">Servises</a></li>
      </ul>

      <div className="icons">
        <a href="#favorites" className="heart-icon">
          <i className="fa-solid fa-heart"></i>
          {favCount > 0 && <span id="favCount">{favCount}</span>}
        </a>
        <Link to="/cart" className="cart-icon">
          <i className="fa-solid fa-cart-shopping"></i>
          {cartCount > 0 && <span id="cartCount">{cartCount}</span>}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;

