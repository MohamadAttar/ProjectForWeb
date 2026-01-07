# Nike Shoes E-Commerce Application

A modern React.js frontend with Node.js/Express backend for a Nike shoes e-commerce website.

## Project Structure

```
ProjectForWeb/
├── client/          # React.js frontend
│   ├── src/
│   │   ├── pages/      # Page components
│   │   ├── components/ # Reusable components
│   │   ├── styles/     # CSS files
│   │   ├── context/    # React contexts
│   │   └── utils/      # Utility functions
│   └── public/         # Static assets
├── server/         # Node.js/Express backend
│   └── src/        # Server source code
└── Project/        # Original PHP files (for reference)
```

## Setup Instructions

### 1. Database Setup

1. Make sure MySQL/MariaDB is running
2. Import the `login.sql` file into your database:
   ```sql
   mysql -u root -p login < login.sql
   ```
   Or use phpMyAdmin to import the SQL file

### 2. Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment:
   - Copy `.env.example` to `.env`
   - Update database credentials in `.env`:
     ```
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=your_password
     DB_NAME=login
     JWT_SECRET=your-secret-key
     PORT=8000
     ```

4. Start the server:
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

   The API will be available at `http://localhost:8000`

### 3. Frontend Setup

1. Open a **new** terminal and navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

   The application will open automatically at `http://localhost:3000`

## Features

- ✅ React.js frontend
- ✅ Node.js/Express backend
- ✅ MySQL database
- ✅ User authentication (JWT)
- ✅ Product browsing
- ✅ Shopping cart (database-backed)
- ✅ Favorites functionality
- ✅ Responsive design matching original PHP version
- ✅ Same UI/styling as original

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
- `GET /api/auth/check` - Check authentication status

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `POST /api/cart/update` - Update item quantity
- `POST /api/cart/remove` - Remove item from cart
- `GET /api/cart/count` - Get cart item count

### Favorites
- `POST /api/favorites/add` - Add item to favorites
- `GET /api/favorites/count` - Get favorites count

## Technology Stack

- **Frontend**: React.js, React Router
- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Authentication**: JWT (JSON Web Tokens)

## Notes

- The cart and favorites are stored in the database
- All styling and UI elements match the original PHP version
- The application uses JWT for authentication
- Database tables (`cart` and `favorites`) are created automatically

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Project Status

✅ Ready for deployment
- Frontend and backend fully functional
- Database-backed cart and favorites
- User authentication implemented
- Responsive design

## Author

University Project - 2026
