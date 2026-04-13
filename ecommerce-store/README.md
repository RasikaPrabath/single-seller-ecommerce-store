# 🛒 ecommerce-store

A professional full-stack MERN (MongoDB, Express, React, Node.js) monorepo for a single-seller e-commerce platform.

## 📦 Project Structure

This monorepo consists of two main applications:

- **`/client`** - React frontend built with Vite, Redux, and Tailwind CSS
- **`/server`** - Express backend API with MongoDB integration

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- npm or yarn
- MongoDB
- Stripe API keys (for payments)

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd ecommerce-store
```

2. Install dependencies for both client and server
```bash
# Install root dependencies (if any)
npm install

# Install client dependencies
cd client
npm install
cd ..

# Install server dependencies
cd server
npm install
cd ..
```

3. Setup environment variables
```bash
# Create .env files from examples
cp server/.env.example server/.env
cp client/.env.example client/.env

# Update with your actual credentials
```

4. Start development servers
```bash
# Terminal 1 - Start backend
cd server
npm run dev

# Terminal 2 - Start frontend
cd client
npm run dev
```

## 📁 Directory Structure

```
ecommerce-store/
├── client/               # React frontend application
├── server/               # Express backend API
├── .github/
│   └── workflows/        # CI/CD pipelines
├── .gitignore
└── README.md
```

## 🛠️ Tech Stack

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **Redux** - State management
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Router** - Navigation

### Backend
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Stripe** - Payment processing
- **Multer** - File uploads
- **Cloudinary** - Image hosting

## 🔧 Development

### Available Scripts

**Frontend:**
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

**Backend:**
```bash
npm run dev      # Start development server with nodemon
npm start        # Start production server
npm run lint     # Run ESLint
```

## 📝 API Documentation

API endpoints are organized by resource:
- `/api/auth` - Authentication routes
- `/api/products` - Product management
- `/api/cart` - Shopping cart
- `/api/orders` - Order management
- `/api/reviews` - Product reviews

## 🔐 Security Features

- JWT-based authentication
- Password encryption with bcrypt
- CORS configuration
- Input validation and sanitization
- Rate limiting
- Secure HTTP headers

## 📦 Dependencies

### Client
- react
- react-dom
- react-router-dom
- @reduxjs/toolkit
- react-redux
- axios
- tailwindcss

### Server
- express
- mongoose
- jsonwebtoken
- bcrypt
- dotenv
- multer
- cloudinary
- stripe
- axios
- cors
- helmet

## 🚀 Deployment

### Frontend (Vercel/Netlify)
- Push to main branch for automatic deployment
- Environment variables configured in platform settings

### Backend (Render/Railway/Heroku)
- Configure environment variables
- Database connection string
- API keys and secrets
- Deploy using platform CLI or Git

## 📄 License

MIT License

## 👥 Contributing

1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit changes (`git commit -m 'Add AmazingFeature'`)
3. Push to branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## 📧 Contact

For support, email: support@ecommerce-store.com
