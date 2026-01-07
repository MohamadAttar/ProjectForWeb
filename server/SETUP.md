# Server Setup Instructions

## Quick Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Create .env File

Create a file named `.env` in the `server` folder with this content:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=login
JWT_SECRET=your-secret-key-change-this-in-production
PORT=8000
```

**Important:** Replace the empty `DB_PASSWORD=` with your MySQL password if you have one.

### 3. Setup Database

1. Make sure MySQL/MariaDB is running
2. Create database:
   ```sql
   CREATE DATABASE login;
   ```
3. Import schema (from project root):
   ```bash
   mysql -u root -p login < ../login.sql
   ```

### 4. Run Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

You should see:
```
🚀 Server running on http://localhost:8000
📡 API available at http://localhost:8000/api
```

## Troubleshooting

### Database Connection Error
- Check MySQL is running
- Verify `.env` file has correct credentials
- Make sure `login` database exists

### Port Already in Use
- Change `PORT=8000` to another port in `.env`
- Update `client/src/utils/api.js` with new port

