# Node E-commerce Backend

A robust and scalable e-commerce backend API built with Node.js.

## Overview

This project provides a complete backend solution for an e-commerce application, including user authentication, product management, order processing, and payment integration.

## Features

- 🔐 **User Authentication & Authorization** - JWT-based auth system
- 👤 **User Management** - Registration, login, profile management
- 📦 **Product Management** - CRUD operations for products and categories
- 🛒 **Shopping Cart** - Add, update, remove items from cart
- 📋 **Order Management** - Order creation, tracking, and history
- 💳 **Payment Integration** - Support for multiple payment gateways
- 📊 **Admin Panel** - Administrative features for managing the platform
- 📧 **Email Services** - Order confirmations, notifications
- 🔍 **Search & Filtering** - Advanced product search capabilities
- 📱 **API Documentation** - Comprehensive API documentation

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB/PostgreSQL
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Joi/Express-validator
- **File Upload**: Multer
- **Email**: Nodemailer
- **Testing**: Jest/Mocha
- **Documentation**: Swagger/OpenAPI

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB/PostgreSQL database
- Git

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Node-Ecom-Backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   Edit the `.env` file with your configuration.

4. Start the development server:
   ```bash
   npm run dev
   ```

## Project Structure

```
Node-Ecom-Backend/
├── src/
│   ├── controllers/     # Request handlers
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   ├── services/        # Business logic
│   ├── utils/           # Utility functions
│   └── config/          # Configuration files
├── tests/               # Test files
├── docs/                # Documentation
├── uploads/             # File uploads
└── logs/                # Application logs
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh token

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `DELETE /api/users/profile` - Delete user account

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id/status` - Update order status (Admin)

## Development

### Branch Structure
- `main` - Production-ready code
- `development_master` - Main development branch
- `feature/*` - Feature branches
- `bugfix/*` - Bug fix branches
- `hotfix/*` - Critical bug fixes

### Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with hot reload
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
DATABASE_URL=mongodb://localhost:27017/ecommerce
# or for PostgreSQL
# DATABASE_URL=postgresql://username:password@localhost:5432/ecommerce

# JWT Configuration
JWT_SECRET=your-jwt-secret
JWT_EXPIRE=7d
JWT_REFRESH_EXPIRE=30d

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_EMAIL=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# Payment Gateway (Example: Stripe)
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_WEBHOOK_SECRET=your-webhook-secret

# File Upload Configuration
MAX_FILE_SIZE=10MB
UPLOAD_PATH=./uploads
```

## Contributing

1. Fork the repository
2. Create a feature branch from `development_master`
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## Testing

Run the test suite:
```bash
npm test
```

Run tests with coverage:
```bash
npm run test:coverage
```

## Deployment

### Production Setup

1. Set environment variables for production
2. Build the application:
   ```bash
   npm run build
   ```
3. Start the production server:
   ```bash
   npm start
   ```

### Docker Deployment

```bash
docker build -t node-ecom-backend .
docker run -p 3000:3000 node-ecom-backend
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions, please contact [your-email@example.com](mailto:your-email@example.com).

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for a list of changes and version history.

---

**Happy Coding! 🚀**