# Pre-Deployment Checklist

Complete these steps before deploying to production.

## ✅ Step 1: Environment Configuration

### Backend (`server/` directory)

1. **Create `.env` file** (copy from `env.example`):
   ```bash
   cd server
   cp env.example .env
   ```

2. **Update `.env` with production values:**
   ```env
   DB_HOST=your_production_db_host
   DB_USER=your_production_db_user
   DB_PASSWORD=your_secure_db_password
   DB_NAME=login
   JWT_SECRET=generate-strong-random-32-character-string
   PORT=8000
   FRONTEND_URL=https://your-frontend-domain.com
   ```

3. **Generate JWT Secret:**
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
   Copy the output and use it as `JWT_SECRET`

### Frontend (`client/` directory)

1. **Create `.env` file** (copy from `env.example`):
   ```bash
   cd client
   cp env.example .env
   ```

2. **Update `.env` with production API URL:**
   ```env
   REACT_APP_API_URL=https://your-backend-domain.com/api
   ```

## ✅ Step 2: Database Setup

1. **Create production database:**
   ```sql
   CREATE DATABASE login;
   ```

2. **Import schema:**
   ```bash
   mysql -u your_user -p login < login.sql
   ```

3. **Verify tables exist:**
   - `users` table
   - `cart` and `favorites` tables will be created automatically

## ✅ Step 3: Test Production Build Locally

### Test Backend:
```bash
cd server
# Make sure .env is configured
npm start
# Test: http://localhost:8000/api
```

### Test Frontend Build:
```bash
cd client
# Make sure .env has REACT_APP_API_URL
npm run build
# Test the build
npx serve -s build -l 3000
```

## ✅ Step 4: Security Checklist

- [ ] Strong JWT_SECRET (32+ characters, random)
- [ ] Secure database password
- [ ] HTTPS enabled (SSL certificate)
- [ ] CORS configured for production domain only
- [ ] `.env` files are in `.gitignore` (never commit them!)
- [ ] Database credentials are secure
- [ ] No hardcoded secrets in code

## ✅ Step 5: Build Frontend

```bash
cd client
npm run build
```

This creates `client/build/` folder - this is what you'll deploy.

## ✅ Step 6: Verify Files

Make sure these files exist:
- ✅ `server/.env` (with production values)
- ✅ `client/.env` (with production API URL)
- ✅ `client/build/` (after running `npm run build`)
- ✅ Database is set up and accessible

## ✅ Step 7: Choose Deployment Platform

### Recommended Options:

**Frontend:**
- Vercel (easiest, free tier)
- Netlify (easy, free tier)
- AWS S3 + CloudFront
- GitHub Pages

**Backend:**
- Railway (easy, $5/month)
- Render (free tier available)
- Heroku ($7/month)
- DigitalOcean Droplet
- AWS EC2

**Database:**
- Railway (managed MySQL)
- PlanetScale (serverless MySQL)
- AWS RDS
- DigitalOcean Managed Database

## 🚀 Ready to Deploy!

Once all checklist items are complete, proceed to deployment using:
- `PRODUCTION_DEPLOYMENT.md` - Complete deployment guide
- `DEPLOYMENT_QUICK_START.md` - Quick reference

