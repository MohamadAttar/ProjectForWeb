# Local Hosting Guide - Nike E-Commerce Application

This guide will help you set up and run the Nike e-commerce application locally on your machine.

## 📋 Prerequisites

Before starting, make sure you have the following installed:

1. **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
2. **MySQL/MariaDB** - [Download MySQL](https://dev.mysql.com/downloads/) or [MariaDB](https://mariadb.org/download/)
3. **Git** (optional, for version control)

## 🗄️ Step 1: Database Setup

1. **Start MySQL/MariaDB service** on your machine

2. **Create the database:**
   ```sql
   CREATE DATABASE login;
   ```

3. **Import the database schema:**
   - Open MySQL command line or phpMyAdmin
   - Select the `login` database
   - Import the `login.sql` file from the project root:
     ```bash
     mysql -u root -p login < login.sql
     ```
   - Or use phpMyAdmin: Go to Import → Choose `login.sql` → Go

4. **Verify the database:**
   - You should have a `users` table with the schema
   - The `cart` and `favorites` tables will be created automatically by the server

## 🔧 Step 2: Backend Server Setup

1. **Navigate to the server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   - Create a `.env` file in the `server` directory (copy from `.env.example` if it exists)
   - Add the following content:
     ```env
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=your_mysql_password
     DB_NAME=login
     JWT_SECRET=your-secret-key-change-this-in-production
     PORT=8000
     ```
   - **Important:** Replace `your_mysql_password` with your actual MySQL root password
   - Replace `your-secret-key-change-this-in-production` with a secure random string

4. **Start the server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

5. **Verify the server is running:**
   - You should see: `🚀 Server running on http://localhost:8000`
   - Open your browser and visit: `http://localhost:8000/api`
   - You should see: `{"message":"Nike Shoes API is running"}`

## 🎨 Step 3: Frontend Setup

1. **Open a NEW terminal window** (keep the server running in the first terminal)

2. **Navigate to the React app directory:**
   ```bash
   cd ProjectForWeb/react-app
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Access the application:**
   - The app will open automatically at: `http://localhost:5173`
   - Or manually open: `http://localhost:5173` in your browser

## ✅ Step 4: Verify Everything Works

1. **Backend is running:**
   - Check terminal: Should show server running on port 8000
   - Visit `http://localhost:8000/api` - should show API message

2. **Frontend is running:**
   - Check terminal: Should show Vite dev server on port 5173
   - Browser should open automatically

3. **Test the application:**
   - Register a new account
   - Login with your credentials
   - Browse products
   - Add items to cart
   - View cart

## 🚨 Troubleshooting

### Database Connection Issues

**Error:** `Database connection error`

**Solutions:**
- Make sure MySQL/MariaDB is running
- Check your `.env` file has correct database credentials
- Verify the database `login` exists
- Check if your MySQL password is correct

### Port Already in Use

**Error:** `Port 8000 is already in use` or `Port 5173 is already in use`

**Solutions:**
- Change the port in `server/.env` (for backend)
- Change the port in `ProjectForWeb/react-app/vite.config.js` (for frontend)
- Or stop the application using that port

### CORS Errors

**Error:** CORS policy errors in browser console

**Solutions:**
- Make sure backend is running on port 8000
- Make sure frontend is running on port 5173
- Check `server/src/server.js` has correct CORS configuration

### Module Not Found Errors

**Error:** `Cannot find module '@vitejs/plugin-react'`

**Solutions:**
- Run `npm install` in the `ProjectForWeb/react-app` directory
- Make sure all dependencies are installed

### API Connection Issues

**Error:** `Failed to fetch` or network errors

**Solutions:**
- Verify backend server is running (`http://localhost:8000/api`)
- Check browser console for specific error messages
- Verify the proxy configuration in `vite.config.js`

## 📁 Project Structure

```
ProjectForWeb/
├── server/                 # Backend Node.js/Express server
│   ├── src/
│   │   ├── server.js      # Main server file
│   │   ├── config/        # Database configuration
│   │   ├── controllers/   # Route controllers
│   │   ├── routes/        # API routes
│   │   ├── models/        # Database models
│   │   └── middleware/    # Auth middleware
│   ├── package.json
│   └── .env               # Environment variables (create this)
│
├── ProjectForWeb/
│   └── react-app/         # Frontend React application
│       ├── src/
│       │   ├── pages/     # Page components
│       │   ├── components/# Reusable components
│       │   ├── context/   # React contexts
│       │   └── utils/     # API utilities
│       ├── package.json
│       └── vite.config.js # Vite configuration
│
└── login.sql              # Database schema
```

## 🔐 Default Test Credentials

After importing `login.sql`, you can test with:
- **Email:** `zahi@icloud.com`
- **Password:** `12345678` (MD5 hash in database)

## 🎯 Quick Start Commands

**Terminal 1 (Backend):**
```bash
cd server
npm install
# Create .env file with database credentials
npm start
```

**Terminal 2 (Frontend):**
```bash
cd ProjectForWeb/react-app
npm install
npm run dev
```

## 📝 Notes

- The cart currently uses localStorage for simplicity. To use the backend API for cart, you'll need to integrate `CartContext` with the API (see `src/utils/api.js` for cart API functions).
- Authentication is fully integrated with the backend API.
- The server automatically creates `cart` and `favorites` tables if they don't exist.
- For production, change the JWT_SECRET to a secure random string.

## 🆘 Need Help?

If you encounter issues:
1. Check the terminal output for error messages
2. Check browser console (F12) for frontend errors
3. Verify all prerequisites are installed
4. Make sure both servers are running
5. Verify database connection and credentials

---

**You're all set!** Your application should now be running locally. 🎉

