# Installation Guide

## Problem
You're getting `npm is not recognized` error because **Node.js is not installed** on your system.

## Solution: Install Node.js

### Step 1: Download and Install Node.js

1. **Download Node.js:**
   - Go to: https://nodejs.org/
   - Download the **LTS (Long Term Support)** version (recommended)
   - Choose the Windows Installer (.msi) for your system (64-bit or 32-bit)

2. **Install Node.js:**
   - Run the downloaded installer
   - Follow the installation wizard
   - **Important:** Make sure to check "Add to PATH" during installation
   - Complete the installation

3. **Verify Installation:**
   - Close and reopen your terminal/PowerShell
   - Run these commands to verify:
     ```bash
     node --version
     npm --version
     ```
   - You should see version numbers (e.g., `v18.17.0` and `9.6.7`)

### Step 2: Install Project Dependencies

After Node.js is installed, you need to install the project dependencies:

#### For Backend (Server):
```bash
cd server
npm install
```

#### For Frontend (Client):
```bash
cd client
npm install
```

### Step 3: Setup Database

1. Make sure MySQL/MariaDB is installed and running
2. Create a database named `login`:
   ```sql
   CREATE DATABASE login;
   ```
3. Import the schema:
   ```bash
   mysql -u root -p login < login.sql
   ```
   Or use phpMyAdmin to import `login.sql`

### Step 4: Configure Backend

1. Create `.env` file in the `server` folder:
   ```bash
   cd server
   ```
   
2. Create `.env` file with this content:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=login
   JWT_SECRET=your-secret-key-change-this
   PORT=8000
   ```
   Replace `your_mysql_password` with your actual MySQL password.

### Step 5: Run the Application

#### Terminal 1 - Start Backend:
```bash
cd server
npm run dev
```
You should see: `🚀 Server running on http://localhost:8000`

#### Terminal 2 - Start Frontend:
```bash
cd client
npm start
```
The browser should automatically open at `http://localhost:3000`

## Troubleshooting

### If `npm` is still not recognized after installing Node.js:

1. **Restart your computer** (sometimes needed for PATH changes)
2. **Or manually add to PATH:**
   - Find where Node.js was installed (usually `C:\Program Files\nodejs\`)
   - Add it to your system PATH environment variable

### If you get database connection errors:

- Make sure MySQL is running
- Check your `.env` file has correct database credentials
- Verify the `login` database exists

### If port 3000 or 8000 is already in use:

- Close other applications using those ports
- Or change the ports in:
  - Server: `server/.env` (PORT=8001)
  - Client: `client/package.json` (change proxy and API URL)

## Quick Checklist

- [ ] Node.js installed
- [ ] Node.js and npm commands work
- [ ] MySQL installed and running
- [ ] Database `login` created
- [ ] `login.sql` imported
- [ ] `server/.env` file created with correct credentials
- [ ] `server/node_modules` installed (`npm install` in server folder)
- [ ] `client/node_modules` installed (`npm install` in client folder)
- [ ] Backend running (`npm run dev` in server folder)
- [ ] Frontend running (`npm start` in client folder)

## Need Help?

If you're still having issues:
1. Make sure Node.js is properly installed: `node --version`
2. Make sure npm is working: `npm --version`
3. Check that all dependencies are installed (node_modules folders exist)
4. Verify database connection settings in `.env`

