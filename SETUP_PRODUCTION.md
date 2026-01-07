# 🚀 Production Setup - Step by Step

This guide will walk you through setting up everything for production deployment.

## Step 1: Generate JWT Secret

Run this command to generate a secure JWT secret:

```bash
node generate-jwt-secret.js
```

**Copy the generated secret** - you'll need it in the next step.

## Step 2: Create Backend Environment File

1. Navigate to server directory:
   ```bash
   cd server
   ```

2. Copy the example file:
   ```bash
   # Windows:
   copy env.example .env
   
   # Linux/Mac:
   cp env.example .env
   ```

3. Open `server/.env` and update these values:
   ```env
   DB_HOST=localhost                    # Your production DB host
   DB_USER=root                         # Your DB user
   DB_PASSWORD=your_mysql_password      # Your DB password
   DB_NAME=login                        # Database name
   JWT_SECRET=paste-generated-secret    # The secret from Step 1
   PORT=8000                            # Server port
   FRONTEND_URL=https://yourdomain.com  # Your production frontend URL
   ```

## Step 3: Create Frontend Environment File

1. Navigate to client directory:
   ```bash
   cd client
   ```

2. Copy the example file:
   ```bash
   # Windows:
   copy env.example .env
   
   # Linux/Mac:
   cp env.example .env
   ```

3. Open `client/.env` and update:
   ```env
   REACT_APP_API_URL=https://your-backend-domain.com/api
   ```

   **For local testing first:**
   ```env
   REACT_APP_API_URL=http://localhost:8000/api
   ```

## Step 4: Build Frontend

**Option A: Automated Build (Recommended)**

**Windows:**
```bash
build-production.bat
```

**Linux/Mac:**
```bash
chmod +x build-production.sh
./build-production.sh
```

**Option B: Manual Build**

```bash
cd client
npm run build
```

This creates the `client/build/` folder with production-ready files.

## Step 5: Test Locally

### Test Backend:
```bash
cd server
npm start
```

Visit: `http://localhost:8000/api`
Should see: `{"message":"Nike Shoes API is running"}`

### Test Frontend Build:
```bash
cd client
npx serve -s build -l 3000
```

Visit: `http://localhost:3000`
Test login/register functionality.

## Step 6: Verify Everything

Check these files exist:
- ✅ `server/.env` (with production values)
- ✅ `client/.env` (with production API URL)
- ✅ `client/build/` (after build)
- ✅ Database is accessible

## Step 7: Deploy!

Now you're ready to deploy. Choose your platform:

### Frontend Deployment:
- **Vercel**: Deploy `client/build/` folder
- **Netlify**: Deploy `client/build/` folder
- **AWS S3**: Upload `client/build/` contents

### Backend Deployment:
- **Railway**: Deploy `server/` folder, set environment variables
- **Render**: Deploy `server/` folder, set environment variables
- **Heroku**: Deploy `server/` folder, set config vars

See `PRODUCTION_DEPLOYMENT.md` for detailed platform instructions.

## 🆘 Troubleshooting

### Build Fails
- Check Node.js version (16+)
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check for errors in console

### Environment Variables Not Working
- Make sure `.env` files are in correct directories
- Restart the server after changing `.env`
- For React, rebuild after changing `REACT_APP_API_URL`

### CORS Errors
- Check `FRONTEND_URL` in `server/.env` matches your frontend domain
- Include protocol (https://) in the URL
- Restart server after changing

### Database Connection Fails
- Verify database credentials in `server/.env`
- Check database is accessible from server
- Verify network/firewall settings

---

**Need help?** Check `PRE_DEPLOYMENT_CHECKLIST.md` for complete checklist.

