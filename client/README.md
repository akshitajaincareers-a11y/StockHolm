# StockFlow Client

React frontend for the StockFlow SaaS Inventory Management System.

## Setup

### Install Dependencies

```bash
cd client
npm install
```

### Start Development Server

```bash
npm start
```

The app will run on `http://localhost:3000`

## API Configuration

The client is configured to communicate with the backend API at `http://localhost:5000/api`.

Authentication tokens are automatically managed:
- Stored in localStorage under the key `stockflow_token`
- Automatically attached to API requests via Authorization header
- Automatically cleared on 401 responses

## Project Structure

- `src/api/` - Axios instance with interceptorsfor authentication
- `src/components/` - Reusable React components
- `src/context/` - Auth context for state management
- `src/pages/` - Page components (Login, Signup, Dashboard, Products)
- `src/App.jsx` - Main app component with routing
- `src/App.css` - Global styles

## Features

- **Authentication** - User signup and login
- **Dashboard** - Inventory overview and low-stock alerts
- **Products** - CRUD operations for managing products
- **Tenant Isolation** - Multi-tenant support with organization scoping

## Technologies

- React 18
- React Router v6
- Axios
- Context API for state management
