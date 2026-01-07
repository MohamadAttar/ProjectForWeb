import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <footer>
      <div className="footer_main">
        <div className="tag">
          <h1>Contact</h1>
          <a href="#"><i className="fa-solid fa-house"></i>123/Baalbeck/Lebanon</a>
          <a href="#"><i className="fa-solid fa-phone"></i>+961 81 464 134</a>
          <a href="#"><i className="fa-solid fa-envelope"></i>zahi@gmail.com</a>
        </div>

        <div className="tag">
          <h1>Get Help</h1>
          <a href="#" className="center">FAQ</a>
          <a href="#" className="center">Shipping</a>
          <a href="#" className="center">Returns</a>
          <a href="#" className="center">Payment Options</a>
        </div>

        <div className="tag">
          <h1>Our Stores</h1>
          <a href="#" className="center">Lebanon</a>
          <a href="#" className="center">KSA</a>
          <a href="#" className="center">USA</a>
          <a href="#" className="center">Japan</a>
        </div>

        <div className="tag">
          <h1>Follw Us</h1>
          <div className="social_link">
            <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
            <a href="#"><i className="fa-brands fa-twitter"></i></a>
            <a href="#"><i className="fa-brands fa-instagram"></i></a>
            <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
          </div>
        </div>

        <div className="tag">
          <h1>Newsletter</h1>
          <div className="search_bar">
            <input type="text" placeholder="You email id here" />
            <button type="submit">Subscribe</button>
          </div>
        </div>

        <div className="tag">
          <h1>Account</h1>
          <button type="button" name="signOut" onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

