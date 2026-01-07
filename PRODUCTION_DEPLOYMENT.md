# Production Deployment Guide

This guide will help you deploy your Nike e-commerce application to production.

## 🎯 Pre-Deployment Checklist

- [ ] Keep `client/` directory (delete `ProjectForWeb/react-app/`)
- [ ] Test application locally first
- [ ] Update environment variables for production
- [ ] Build frontend for production
- [ ] Configure production database
- [ ] Set up hosting platform

## 📦 Step 1: Clean Up Project

**Delete the duplicate frontend:**
```bash
# Delete ProjectForWeb/react-app directory (keep client/)
rm -rf ProjectForWeb/react-app
```

**Keep only:**
- ✅ `client/` - Frontend (React with Create React App)
- ✅ `server/` - Backend (Node.js/Express)

## 🔧 Step 2: Update Server for Production

### Update CORS in `server/src/server.js`

Change CORS to allow your production domain:

```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
```

### Update `.env` for Production

Create production `.env` file in `server/`:

```env
# Database (Production)
DB_HOST=your_production_db_host
DB_USER=your_db_user
DB_PASSWORD=your_secure_password
DB_NAME=login

# JWT Secret (USE A STRONG RANDOM STRING!)
JWT_SECRET=generate-a-very-long-random-string-here

# Server Port
PORT=8000

# Frontend URL (for CORS)
FRONTEND_URL=https://yourdomain.com
```

## 🌐 Step 3: Update Frontend for Production

### Update API URL in `client/src/utils/api.js`

Change the base URL to use environment variable:

```javascript
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});
```

### Create `.env` file in `client/` directory:

```env
REACT_APP_API_URL=https://your-backend-domain.com/api
```

**For local development:**
```env
REACT_APP_API_URL=http://localhost:8000/api
```

## 🏗️ Step 4: Build Frontend for Production

```bash
cd client
npm run build
```

This creates an optimized `build/` folder with production-ready files.

## 🚀 Deployment Options

### Option A: Deploy to Vercel (Frontend) + Railway/Render (Backend)

#### Frontend on Vercel:
1. Install Vercel CLI: `npm i -g vercel`
2. Go to `client/` directory
3. Run: `vercel`
4. Add environment variable: `REACT_APP_API_URL=https://your-backend-url.com/api`

#### Backend on Railway/Render:
1. Connect your GitHub repository
2. Set root directory to `server/`
3. Add environment variables from `.env`
4. Deploy!

### Option B: Deploy to Heroku (Both)

#### Backend on Heroku:
```bash
cd server
heroku create your-app-name-backend
heroku config:set DB_HOST=...
heroku config:set DB_USER=...
heroku config:set DB_PASSWORD=...
heroku config:set JWT_SECRET=...
heroku config:set FRONTEND_URL=https://your-frontend-url.com
git push heroku main
```

#### Frontend on Heroku:
```bash
cd client
heroku create your-app-name-frontend
heroku config:set REACT_APP_API_URL=https://your-backend-url.com/api
# Add buildpack for static sites
heroku buildpacks:set heroku/nodejs
git push heroku main
```

### Option C: Deploy to Netlify (Frontend) + DigitalOcean/Railway (Backend)

#### Frontend on Netlify:
1. Build: `cd client && npm run build`
2. Deploy `build/` folder to Netlify
3. Add environment variable: `REACT_APP_API_URL`

#### Backend on DigitalOcean/Railway:
- Follow platform-specific Node.js deployment guides
- Set environment variables
- Point to production database

### Option D: Traditional VPS (Ubuntu/Debian)

#### On your VPS:

1. **Install Node.js and PM2:**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
sudo npm install -g pm2
```

2. **Clone your repository:**
```bash
git clone your-repo-url
cd ProjectForWeb
```

3. **Set up Backend:**
```bash
cd server
npm install
# Create .env file with production values
pm2 start src/server.js --name "nike-backend"
pm2 save
```

4. **Set up Frontend:**
```bash
cd ../client
npm install
npm run build
# Serve with nginx or serve the build folder
```

5. **Configure Nginx:**
```nginx
# Frontend
server {
    listen 80;
    server_name yourdomain.com;
    
    root /path/to/client/build;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}

# Backend API
server {
    listen 80;
    server_name api.yourdomain.com;
    
    location / {
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 🗄️ Step 5: Production Database Setup

### Option A: Managed Database (Recommended)
- **Railway**: Managed MySQL
- **PlanetScale**: Serverless MySQL
- **AWS RDS**: Scalable MySQL
- **DigitalOcean**: Managed Databases

### Option B: Same Server Database
```bash
sudo apt-get install mysql-server
sudo mysql_secure_installation
mysql -u root -p
CREATE DATABASE login;
# Import login.sql
```

## 🔒 Security Checklist

- [ ] Use strong JWT_SECRET (random 32+ character string)
- [ ] Use HTTPS (SSL certificate)
- [ ] Update CORS to only allow your domain
- [ ] Use environment variables (never commit .env)
- [ ] Enable database SSL if using managed DB
- [ ] Set secure database passwords
- [ ] Enable rate limiting on API
- [ ] Use helmet.js for security headers

## 📝 Environment Variables Summary

### Backend (`server/.env`):
```env
DB_HOST=your_db_host
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=login
JWT_SECRET=your-very-long-random-secret
PORT=8000
FRONTEND_URL=https://your-frontend-domain.com
```

### Frontend (`client/.env`):
```env
REACT_APP_API_URL=https://your-backend-domain.com/api
```

## 🧪 Testing Production Build Locally

1. **Build frontend:**
```bash
cd client
npm run build
```

2. **Serve build folder:**
```bash
# Install serve globally
npm install -g serve

# Serve the build
serve -s build -l 3000
```

3. **Test with production backend URL**

## 🐛 Common Production Issues

### CORS Errors
- Check `FRONTEND_URL` in backend `.env`
- Verify CORS origin matches your frontend domain

### API Connection Failed
- Check `REACT_APP_API_URL` in frontend `.env`
- Verify backend is accessible
- Check firewall/security groups

### Database Connection Failed
- Verify database credentials
- Check database is accessible from server
- Verify network security groups

### Build Fails
- Check Node.js version (should be 16+)
- Clear `node_modules` and reinstall
- Check for missing dependencies

## 📊 Recommended Hosting Platforms

| Service | Frontend | Backend | Database | Cost |
|---------|----------|---------|----------|------|
| Vercel | ✅ Excellent | ❌ | ❌ | Free tier |
| Netlify | ✅ Excellent | ❌ | ❌ | Free tier |
| Railway | ✅ Good | ✅ Excellent | ✅ Yes | $5/month |
| Render | ✅ Good | ✅ Excellent | ✅ Yes | Free tier |
| Heroku | ✅ Good | ✅ Good | ✅ Add-on | $7/month |
| DigitalOcean | ✅ Manual | ✅ Manual | ✅ Manual | $6/month |

## 🎉 Quick Deploy Commands

**Build for production:**
```bash
cd client
npm run build
```

**Start backend with PM2:**
```bash
cd server
pm2 start src/server.js --name nike-backend
pm2 save
pm2 startup
```

**Check status:**
```bash
pm2 status
pm2 logs nike-backend
```

---

**Your app is ready for production!** 🚀

