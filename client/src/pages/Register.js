import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../styles/index.css';

const Register = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { register, user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/homepage');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const result = await register(firstName, lastName, email, password);
    if (result.success) {
      navigate('/homepage');
    } else {
      setError(result.message || 'Registration failed');
    }
  };

  return (
    <div className="login_form">
      <div className="left">
        <img src="/image/logshoes.png" alt="Nike Shoes" />
      </div>

      <div className="right">
        <div id="registerForm" className="form-container active">
          <h1>Create Your Account</h1>

          <form onSubmit={handleSubmit}>
            {error && <p style={{ color: 'red', marginBottom: '10px' }}>{error}</p>}

            <p>First Name</p>
            <div className="password">
              <i className="fa-solid fa-user"></i>
              <input
                type="text"
                name="firstname"
                placeholder="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </div>
            <br />
            <p>Last Name</p>
            <div className="password">
              <i className="fa-solid fa-user"></i>
              <input
                type="text"
                name="lastname"
                placeholder="Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </div>
            <br />
            <p>Email</p>
            <div className="password">
              <i className="fa-solid fa-envelope"></i>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <br />
            <p>Password</p>
            <div className="password">
              <i className="fa-solid fa-lock"></i>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div style={{ margin: '10px 0' }}>
              <input type="checkbox" id="remember" name="remember" />
              <label htmlFor="remember">Remember Me</label>
            </div>

            <button type="submit" name="signUp">Register</button>

            <p className="register-link">
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;

