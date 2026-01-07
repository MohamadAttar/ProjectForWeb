# React Client

This is the React.js frontend for the Nike Shoes application.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Make sure the backend server is running (see server/README.md)

3. Start the development server:
   ```bash
   npm start
   ```

The app will run on http://localhost:3000

## Project Structure

- `src/pages/` - Page components (Login, Register, Homepage, Cart)
- `src/components/` - Reusable components (Navbar, Footer, ProductCard, etc.)
- `src/styles/` - CSS stylesheets
- `src/context/` - React context providers (AuthContext)
- `src/utils/` - Utility functions (API client)
- `public/image/` - Static images

## Features

- User authentication (login/register) - JWT based
- Product browsing
- Shopping cart - stored in database
- Favorites - stored in database
- Responsive design matching original design

## API Connection

The frontend connects to the Node.js backend API at `http://localhost:8000/api`

Make sure the backend server is running before starting the frontend.
