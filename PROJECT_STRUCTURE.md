# Project Structure

## Overview
This is a full-stack e-commerce application with React.js frontend and Node.js/Express backend.

## Directory Structure

```
ProjectForWeb/
├── client/                 # React.js Frontend
│   ├── public/
│   │   ├── image/         # Static images
│   │   └── index.html     # HTML template
│   ├── src/
│   │   ├── components/    # Reusable React components
│   │   │   ├── Footer.js
│   │   │   ├── Navbar.js
│   │   │   ├── PrivateRoute.js
│   │   │   └── ProductCard.js
│   │   ├── context/       # React Context providers
│   │   │   └── AuthContext.js
│   │   ├── pages/         # Page components
│   │   │   ├── Cart.js
│   │   │   ├── Homepage.js
│   │   │   ├── Login.js
│   │   │   └── Register.js
│   │   ├── styles/        # CSS stylesheets
│   │   │   ├── cart.css
│   │   │   └── index.css
│   │   ├── utils/         # Utility functions
│   │   │   └── api.js     # Axios API client
│   │   ├── App.js         # Main React component
│   │   └── index.js       # React entry point
│   ├── package.json       # React dependencies
│   ├── README.md          # Client documentation
│   └── .gitignore         # Git ignore rules
│
├── server/                 # Node.js/Express Backend
│   ├── src/
│   │   ├── config/        # Configuration files
│   │   │   └── database.js # MySQL connection
│   │   ├── controllers/   # Business logic
│   │   │   ├── authController.js
│   │   │   ├── cartController.js
│   │   │   └── favoritesController.js
│   │   ├── middleware/    # Express middleware
│   │   │   └── auth.js    # JWT authentication
│   │   ├── models/        # Database models
│   │   │   ├── Cart.js
│   │   │   ├── Favorite.js
│   │   │   └── User.js
│   │   ├── routes/        # API routes
│   │   │   ├── authRoutes.js
│   │   │   ├── cartRoutes.js
│   │   │   └── favoritesRoutes.js
│   │   └── server.js      # Express server entry point
│   ├── package.json       # Node.js dependencies
│   ├── README.md          # Server documentation
│   ├── start.bat          # Windows start script
│   ├── start.sh           # Linux/Mac start script
│   └── .gitignore         # Git ignore rules
│
├── login.sql              # Database schema
├── README.md              # Main project documentation
├── QUICKSTART.md          # Quick start guide
├── PROJECT_STRUCTURE.md   # This file
└── .gitignore            # Root git ignore rules
```

## Technology Stack

### Frontend (Client)
- **React.js** 18.2.0
- **React Router** 6.20.0
- **Axios** 1.6.2
- **CSS3** (custom styles)

### Backend (Server)
- **Node.js**
- **Express.js** 4.18.2
- **MySQL2** 3.6.5
- **JWT** (jsonwebtoken) 9.0.2
- **CORS** 2.8.5
- **dotenv** 16.3.1

## Key Features

### Authentication
- User registration
- User login
- JWT token-based authentication
- Protected routes

### Shopping Cart
- Add items to cart
- Update quantities
- Remove items
- View cart total

### Favorites
- Add products to favorites
- View favorites count

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/check` - Check auth status
- `POST /api/auth/logout` - Logout user

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `POST /api/cart/update` - Update item quantity
- `POST /api/cart/remove` - Remove item
- `GET /api/cart/count` - Get cart count

### Favorites
- `POST /api/favorites/add` - Add to favorites
- `GET /api/favorites/count` - Get favorites count

## Database

- **MySQL/MariaDB**
- Database name: `login`
- Tables:
  - `users` - User accounts
  - `cart` - Shopping cart items (auto-created)
  - `favorites` - Favorite items (auto-created)

## Setup

1. **Database**: Import `login.sql`
2. **Backend**: `cd server && npm install && npm start`
3. **Frontend**: `cd client && npm install && npm start`

See `QUICKSTART.md` for detailed instructions.

