# 🌱 Agroic - Agricultural Marketplace Platform

<div align="center">
  <img src="https://user-images.githubusercontent.com/49508237/104348350-a5485a80-5527-11eb-854b-b2477bfeb96d.png?" width="500" alt="Agroic Logo">
  
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
  [![Node.js](https://img.shields.io/badge/Node.js-14.6+-green.svg)](https://nodejs.org/)
  [![React](https://img.shields.io/badge/React-17.0.1-blue.svg)](https://reactjs.org/)
  [![MongoDB](https://img.shields.io/badge/MongoDB-5.11.7-green.svg)](https://mongodb.com/)
</div>

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

## 🌟 Overview

**Agroic** is a comprehensive agricultural marketplace platform that revolutionizes the way farmers, suppliers, and consumers interact in the agricultural ecosystem. The platform provides a seamless digital marketplace for agricultural products, equipment rental, and farming services.

### Key Objectives
- Connect farmers with suppliers and consumers
- Facilitate agricultural product trading
- Provide equipment rental services
- Enable efficient agricultural supply chain management
- Support sustainable farming practices

## ✨ Features

### 🚜 For Farmers
- **Product Management**: Add, edit, and delete agricultural products
- **Seed & Pesticide Purchase**: Browse and purchase seeds and pesticides
- **Machine Rental**: Rent heavy agricultural machinery
- **Profile Management**: Edit personal and farm information
- **Address Management**: Manage multiple delivery addresses
- **Order Tracking**: Track orders and deliveries

### 🏪 For Suppliers
- **Product Listing**: List agricultural products for sale
- **Inventory Management**: Track stock levels and pricing
- **Order Management**: Process and fulfill orders
- **Profile Customization**: Manage company and personal profiles
- **Revenue Tracking**: Monitor sales and earnings

### 🛒 For Consumers
- **Product Browsing**: Explore agricultural products
- **Shopping Cart**: Add products and manage quantities
- **Secure Checkout**: Multiple payment options including PayPal
- **Order History**: Track past purchases
- **Product Reviews**: Rate and review products

### 🔧 Admin Features
- **User Management**: Manage farmers, suppliers, and consumers
- **Product Oversight**: Monitor and manage all products
- **Order Management**: Track and process all orders
- **Analytics Dashboard**: View platform statistics
- **Map Integration**: Geographic visualization of users and orders

### 💳 Payment & Security
- **PayPal Integration**: Secure payment processing
- **JWT Authentication**: Secure user authentication
- **Password Encryption**: Bcrypt password hashing
- **Input Validation**: Comprehensive data validation

## 🛠 Technology Stack

### Frontend
- **React.js 17.0.1** - UI framework
- **React Router DOM** - Client-side routing
- **Redux** - State management
- **React Bootstrap** - UI components
- **Material-UI** - Additional UI components
- **Chart.js** - Data visualization
- **Google Maps API** - Location services
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Bcryptjs** - Password hashing
- **Multer** - File upload handling
- **Morgan** - HTTP request logger

### Development Tools
- **Nodemon** - Development server
- **Concurrently** - Run multiple commands
- **ESLint** - Code linting
- **Prettier** - Code formatting

## 📁 Project Structure

```
web-cw-main/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database configuration
│   ├── controllers/              # Route controllers
│   │   ├── consumerProductControlller.js
│   │   ├── orderController.js
│   │   ├── productLendMachineController.js
│   │   ├── productSeedController.js
│   │   ├── supplierController.js
│   │   └── userController.js
│   ├── data/                    # Sample data
│   │   ├── consumer.js
│   │   ├── lendMachines.js
│   │   ├── seeds.js
│   │   └── users.js
│   ├── middleware/              # Custom middleware
│   │   ├── authMiddleware.js
│   │   └── errorMiddlware.js
│   ├── models/                  # Database models
│   │   ├── consumerProductModel.js
│   │   ├── orderSeedModel.js
│   │   ├── productLendMachineModel.js
│   │   ├── productSeedModel.js
│   │   ├── supplierModel.js
│   │   └── userModel.js
│   ├── routes/                  # API routes
│   │   ├── orderRoutes.js
│   │   ├── productRoutes.js
│   │   ├── supplierRoutes.js
│   │   ├── uploadRoutes.js
│   │   └── userRoutes.js
│   ├── utils/                   # Utility functions
│   │   └── genarateToken.js
│   ├── seeder.js               # Database seeder
│   └── server.js               # Main server file
├── frontend/
│   ├── public/                 # Static assets
│   │   ├── images/            # Product and service images
│   │   └── index.html
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   ├── screens/          # Page components
│   │   ├── actions/          # Redux actions
│   │   ├── reducers/         # Redux reducers
│   │   ├── constants/        # Application constants
│   │   └── App.js            # Main App component
│   └── package.json
├── uploads/                   # File uploads
├── package.json              # Root package.json
└── README.md
```

## 📋 Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js** (v14.6 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas)
- **Git**

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/agroic-marketplace.git
cd agroic-marketplace
```

### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/agroic
JWT_SECRET=your_jwt_secret_key_here
PAYPAL_CLIENT_ID=your_paypal_client_id
```

Create a `.env` file in the frontend directory:

```env
REACT_APP_GOOGLE_KEY=your_google_maps_api_key
```

### 4. Database Setup

```bash
# Start MongoDB (if running locally)
mongod

# Seed the database with sample data
npm run data:import
```

## 🎯 Usage

### Development Mode

```bash
# Run both frontend and backend concurrently
npm run dev

# Or run them separately:

# Backend only (runs on port 5000)
npm run server

# Frontend only (runs on port 3000)
npm run client
```

### Production Mode

```bash
# Build frontend for production
cd frontend
npm run build
cd ..

# Start production server
npm start
```

### Database Management

```bash
# Import sample data
npm run data:import

# Clear all data
npm run data:destroy
```

## 🔌 API Endpoints

### Authentication
- `POST /api/users/login` - User login
- `POST /api/users/register` - User registration
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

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
- `PUT /api/orders/:id/pay` - Update order payment status

### File Upload
- `POST /api/upload` - Upload product images

## 📸 Screenshots

### Homepage
![Homepage](https://via.placeholder.com/800x400?text=Homepage+View)

### Product Catalog
![Product Catalog](https://via.placeholder.com/800x400?text=Product+Catalog)

### User Dashboard
![Dashboard](https://via.placeholder.com/800x400?text=User+Dashboard)

### Shopping Cart
![Shopping Cart](https://via.placeholder.com/800x400?text=Shopping+Cart)

## 🤝 Contributing

We welcome contributions to improve Agroic! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Sanjula De Alwis** - *Initial work* - [GitHub Profile](https://github.com/sanjula)

## 🙏 Acknowledgments

- React.js community for excellent documentation
- MongoDB for robust database solutions
- PayPal for payment integration
- Google Maps for location services
- All contributors who helped improve this project

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/yourusername/agroic-marketplace/issues) page
2. Create a new issue with detailed information
3. Contact the development team

## 🔮 Future Enhancements

- [ ] Mobile application (React Native)
- [ ] Real-time chat system
- [ ] Advanced analytics dashboard
- [ ] Machine learning recommendations
- [ ] IoT integration for farm monitoring
- [ ] Blockchain integration for supply chain transparency
- [ ] Multi-language support
- [ ] Advanced search and filtering

---

<div align="center">
  <p>Made with ❤️ for the agricultural community</p>
  <p>© 2024 Agroic Marketplace. All rights reserved.</p>
</div>