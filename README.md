# Coffee Shop - MERN Stack E-Commerce Platform

A comprehensive, production-ready coffee shop e-commerce platform built with MongoDB, Express.js, React.js, and Node.js.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Admin Access](#admin-access)
- [Deployment](#deployment)

## ✨ Features

### User Features
- User authentication (JWT-based) with email verification
- Product browsing with search, filtering, and sorting
- Shopping cart with persistent storage
- Secure checkout with Stripe payment integration
- Order history and tracking
- Product reviews and ratings
- Responsive design for all devices

### Admin Features
- Admin dashboard with analytics
- Product management (CRUD operations)
- Order management and status updates
- Category management
- Image upload to Cloudinary

## 🛠 Tech Stack

**Frontend:**
- React 18 with Hooks
- React Router for navigation
- Context API for state management
- Axios for API calls
- Stripe React for payment processing
- Lucide React for icons
- Custom CSS with modern design system

**Backend:**
- Node.js & Express.js
- MongoDB with Mongoose ODM
- JWT for authentication
- Bcrypt for password hashing
- Stripe for payment processing
- Cloudinary for image storage
- NodeMailer for email notifications
- Express Validator for input validation
- Helmet & CORS for security

## 📦 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager

You'll also need accounts for:
- [Stripe](https://stripe.com) (for payment processing)
- [Cloudinary](https://cloudinary.com) (for image uploads)
- Email service (Gmail recommended for development)

## 🚀 Installation

### 1. Clone the repository
```bash
cd d:/Reacts/coffee-shop-mern
```

### 2. Install Backend Dependencies
```bash
cd server
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../client
npm install
```

## ⚙️ Configuration

### Backend Configuration

1. Create `.env` file in the `server` directory:

```bash
cd server
copy .env.example .env
```

2. Edit `.env` file with your credentials:

```env
# Server Configuration
NODE_ENV=development
PORT=5000

# Database
MONGODB_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/coffee-shop

# JWT Secret (generate a secure random string)
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d

# Stripe (Get from https://dashboard.stripe.com/apikeys)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# Email (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-specific-password
EMAIL_FROM=Coffee Shop <noreply@coffeeshop.com>

# Cloudinary (Get from https://cloudinary.com/console)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Frontend URL
CLIENT_URL=http://localhost:5173
```

**Note:** For Gmail, you need to create an [App Password](https://support.google.com/accounts/answer/185833).

### Frontend Configuration

1. Create `.env` file in the `client` directory:

```bash
cd client
copy .env.example .env
```

2. Edit `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
```

## 🏃 Running the Application

### Development Mode

**Option 1: Run Backend and Frontend Separately**

Terminal 1 - Backend:
```bash
cd server
npm run dev
```

Terminal 2 - Frontend:
```bash
cd client
npm run dev
```

**Option 2: Seed Database First (Recommended)**

```bash
cd server
npm run seed
```

This will create:
- Admin user: `admin@coffeeshop.com` / `admin123`
- Regular user: `john@example.com` / `password123`
- Categories and sample products

### Access the Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000

## 📁 Project Structure

```
coffee-shop-mern/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── context/       # Context providers
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── App.jsx        # Main app component
│   │   ├── main.jsx       # Entry point
│   │   └── index.css      # Global styles
│   └── package.json
│
├── server/                # Node.js backend
│   ├── config/           # Configuration files
│   ├── controllers/      # Route controllers
│   ├── middleware/       # Custom middleware
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── utils/            # Utility functions
│   ├── server.js         # Entry point
│   └── package.json
│
└── README.md
```

## 📚 API Documentation

### Authentication Endpoints
```
POST   /api/auth/register         - Register new user
POST   /api/auth/login            - Login user
GET    /api/auth/me               - Get current user
POST   /api/auth/forgot-password  - Request password reset
PUT    /api/auth/reset-password/:token - Reset password
```

### Product Endpoints
```
GET    /api/products              - Get all products (with filters)
GET    /api/products/featured     - Get featured products
GET    /api/products/:id          - Get single product
POST   /api/products              - Create product (Admin)
PUT    /api/products/:id          - Update product (Admin)
DELETE /api/products/:id          - Delete product (Admin)
POST   /api/products/:id/reviews  - Create review (Auth)
```

### Order Endpoints
```
POST   /api/orders                - Create new order (Auth)
GET    /api/orders/myorders       - Get user orders (Auth)
GET    /api/orders/:id            - Get order by ID (Auth)
GET    /api/orders                - Get all orders (Admin)
PUT    /api/orders/:id/status     - Update order status (Admin)
```

### Payment Endpoints
```
POST   /api/payment/create-payment-intent - Create Stripe payment intent (Auth)
POST   /api/payment/webhook               - Stripe webhook handler
```

### Category Endpoints
```
GET    /api/categories            - Get all categories
GET    /api/categories/:id        - Get single category
POST   /api/categories            - Create category (Admin)
PUT    /api/categories/:id        - Update category (Admin)
DELETE /api/categories/:id        - Delete category (Admin)
```

## 👤 Admin Access

**Default Admin Credentials (after seeding):**
- Email: `admin@coffeeshop.com`
- Password: `admin123`

**Admin Features:**
- Access admin dashboard at `/admin`
- Manage products at `/admin/products`
- Manage orders at `/admin/orders`

## 🌐 Deployment

### Backend Deployment (Heroku/Railway/Render)

1. Set environment variables in your hosting platform
2. Ensure MongoDB Atlas is configured
3. Update CLIENT_URL to your frontend domain
4. Set NODE_ENV to "production"

### Frontend Deployment (Vercel/Netlify)

1. Build the frontend:
```bash
cd client
npm run build
```

2. Set environment variables:
```
VITE_API_URL=https://your-backend-url.com/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_your_live_key
```

3. Deploy the `dist` folder

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Input validation with express-validator
- Rate limiting to prevent abuse
- Helmet for security headers
- CORS configuration
- XSS protection

## 📧 Email Notifications

The application sends emails for:
- Order confirmations
- Password reset requests
- Welcome emails (optional)

## 💳 Payment Testing

Use Stripe test cards:
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`
- Any future expiry date and CVC

## 🐛 Troubleshooting

**MongoDB Connection Error:**
- Verify MONGODB_URI is correct
- Check if IP is whitelisted in MongoDB Atlas
- Ensure network connectivity

**Stripe Webhook Error:**
- Use Stripe CLI for local testing: `stripe listen --forward-to localhost:5000/api/payment/webhook`
- Get webhook secret with `stripe listen --print-secret`

**Email Not Sending:**
- For Gmail, enable "Less secure app access" or use App Password
- Check EMAIL_USER and EMAIL_PASSWORD are correct

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📞 Support

For issues and questions, please open an issue in the repository.

## 🎉 Acknowledgments

- Coffee images from Unsplash
- Icons from Lucide React
- Payment processing by Stripe
- Cloud storage by Cloudinary

---

Built with ☕ and ❤️
