# Node.js Backend Server

Express.js backend API for the Nike Shoes e-commerce application.

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   Copy `.env.example` to `.env` and update database credentials:
   ```bash
   cp .env.example .env
   ```

3. **Database Setup:**
   - Make sure MySQL/MariaDB is running
   - Import the `login.sql` file (from root directory) into your database
   - Update `.env` with your database credentials

4. **Start the server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:8000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/check` - Check authentication status
- `POST /api/auth/logout` - Logout user

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `POST /api/cart/update` - Update item quantity
- `POST /api/cart/remove` - Remove item from cart
- `GET /api/cart/count` - Get cart item count

### Favorites
- `POST /api/favorites/add` - Add item to favorites
- `GET /api/favorites/count` - Get favorites count

## Database

The server automatically creates `cart` and `favorites` tables if they don't exist.

If you prefer to create the table manually or need to inspect the schema, there is an SQL script available at `sql/create_cart.sql` which will create the `cart` table (requires `users` table to exist).

## Environment Variables

- `DB_HOST` - Database host (default: localhost)
- `DB_USER` - Database user (default: root)
- `DB_PASSWORD` - Database password
- `DB_NAME` - Database name (default: login)
- `JWT_SECRET` - Secret key for JWT tokens
- `PORT` - Server port (default: 8000)

