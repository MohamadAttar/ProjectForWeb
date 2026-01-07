# Quick Start Guide

## ⚠️ IMPORTANT: Install Node.js First!

**If you get `npm is not recognized` error, you need to install Node.js first!**

1. Download from: https://nodejs.org/ (LTS version)
2. Install it (make sure "Add to PATH" is checked)
3. Restart your terminal
4. Verify: `node --version` and `npm --version`

See `INSTALLATION.md` for detailed instructions.

## Setup & Run

### 1. Database Setup

1. Make sure MySQL/MariaDB is installed and running
2. Create database:
   ```sql
   CREATE DATABASE login;
   ```
3. Import the `login.sql` file:
   ```bash
   mysql -u root -p login < login.sql
   ```
   Or use phpMyAdmin to import the SQL file

### 2. Backend Setup (Terminal 1)

```bash
cd server
npm install
```

Create `server/.env` file:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=login
JWT_SECRET=your-secret-key-change-this
PORT=8000
```

Start backend:
```bash
npm run dev
```

You should see: `🚀 Server running on http://localhost:8000`

### 3. Frontend Setup (Terminal 2)

Open a **NEW terminal window**:

```bash
cd client
npm install
npm start
```

Frontend will open at `http://localhost:3000`

## That's It!

The application is now running:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api

## First Time Use

1. Click "Register" to create an account
2. Browse products on the homepage
3. Add items to cart or favorites
4. View your cart by clicking the cart icon

## Troubleshooting

### npm is not recognized
→ Install Node.js from https://nodejs.org/

### Database connection error
→ Check MySQL is running and `.env` has correct credentials

### Port already in use
→ Close other applications or change ports in `.env` and `client/src/utils/api.js`
