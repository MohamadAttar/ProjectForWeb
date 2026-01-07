import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, useSearchParams, Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../styles/index.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [searchParams] = useSearchParams();
  const { login, user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/homepage');
    }
  }, [user, navigate]);

  const formToShow = searchParams.get('form') === 'register' ? 'registerForm' : 'loginForm';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const result = await login(email, password);
    if (result.success) {
      navigate('/homepage');
    } else {
      setError(result.message || 'Login failed');
    }
  };

  if (formToShow === 'registerForm') {
    return <Navigate to="/register" replace />;
  }

  return (
    <div className="login_form">
      <div className="left">
        <img src="/image/logshoes.png" alt="Nike Shoes" />
      </div>

      <div className="right">
        <div id="loginForm" className="form-container active">
          <h1>Welcome To NIKE!</h1>

          <form onSubmit={handleSubmit}>
            {error && <p style={{ color: 'red', marginBottom: '10px' }}>{error}</p>}
            
            <p>User Name</p>
            <div className="user">
              <i className="fa-solid fa-user"></i>
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <p className="passworg_tag">Password</p>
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

            <p className="forget">Forget Password ?</p>

            <button type="submit" name="signIn">Login</button>
            <p className="register-link">
              Don't have an account? <a href="/register">Register</a>
            </p>
            <div className="loging_icon">
              <a href="#"><img src="/image/google.png" alt="Google" /></a>
              <a href="#"><img src="/image/facebook.png" alt="Facebook" /></a>
              <a href="#"><img src="/image/twitter.png" alt="Twitter" /></a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

