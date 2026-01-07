# Client Setup Instructions

## Quick Setup

### 1. Install Dependencies
```bash
npm install
```

This will install:
- React
- React Router
- Axios
- And all other dependencies

### 2. Run Development Server
```bash
npm start
```

The app will:
- Open automatically at `http://localhost:3000`
- Hot-reload when you make changes
- Show errors in the browser console

### 3. Build for Production
```bash
npm run build
```

Creates optimized production build in `build/` folder.

## Important Notes

- **Make sure the backend server is running first!**
- The frontend connects to `http://localhost:8000/api`
- If backend is on different port, update `client/src/utils/api.js`

## Troubleshooting

### Port 3000 Already in Use
- Close other applications using port 3000
- Or set different port: `set PORT=3001 && npm start`

### Cannot Connect to API
- Make sure backend server is running
- Check backend is on `http://localhost:8000`
- Verify CORS is enabled in backend

