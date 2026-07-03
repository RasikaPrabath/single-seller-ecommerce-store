# 🛒 Single-Seller E-Commerce Store

A full-stack MERN application for managing an online store with products, shopping cart, Stripe payments, and admin dashboard.

## 📊 Quick Overview

| Aspect | Details |
|--------|---------|
| **Stack** | JavaScript (React + Express + MongoDB) |
| **Frontend** | React 18, Vite, Redux, Tailwind CSS |
| **Backend** | Express.js, Node.js, Mongoose |
| **Database** | MongoDB Atlas |
| **Payments** | Stripe API |
| **Auth** | JWT + bcrypt |
| **Hosting** | Images on Cloudinary |

## 📁 Project Structure

```
ecommerce-store/
├── client/          → React frontend (Vite + Redux)
├── server/          → Express API (REST endpoints)
└── package.json     → Monorepo configuration
```

## 🚀 Quick Start

```bash
# Install dependencies
npm install && cd client && npm install && cd ../server && npm install && cd ..

# Setup .env files (backend & frontend)
cp server/.env.example server/.env
cp client/.env.example client/.env

# Start development
npm run dev
```

**Frontend:** `http://localhost:3002`  
**Backend:** `http://localhost:5001`

## 🎯 Key Features

| Feature | Location |
|---------|----------|
| Product Browse & Search | `/products` |
| Shopping Cart | `/cart` |
| Checkout & Payment | `/checkout` → Stripe |
| User Auth (Login/Register) | `/login`, `/register` |
| Order History | `/account/orders` |
| Admin Dashboard | `/admin` |
| Product Reviews | Product detail page |

## 📡 Main API Endpoints

- `POST /api/auth/register` — Create account
- `POST /api/auth/login` — Login
- `GET /api/products` — List products
- `GET /api/cart` — Get cart (protected)
- `POST /api/orders/create` — Create order (protected)
- `GET /api/orders` — User orders (protected)

## 🔐 Security

- JWT token authentication
- Password encrypted with bcrypt
- Rate limiting on sensitive endpoints
- CORS & security headers (Helmet)
- Input validation

## 📦 Tech Stack Summary

**Frontend:** React + Redux + Tailwind + Vite  
**Backend:** Express + Mongoose + JWT  
**Database:** MongoDB  
**Payments:** Stripe  
**Storage:** Cloudinary  

## 👨‍💻 Environment Variables Needed

**Backend (.env):**
```
MONGO_URI=<mongodb_connection>
JWT_SECRET=<your_secret>
STRIPE_SECRET_KEY=<stripe_key>
CLIENT_URL=http://localhost:3002
PORT=5001
```

**Frontend (.env):**
```
VITE_API_URL=http://localhost:5001
VITE_STRIPE_PUBLIC_KEY=<stripe_key>
```

## 📝 Available Commands

```bash
npm run dev       # Start frontend + backend
npm run build     # Build both apps
npm run lint      # Lint both apps
npm run format    # Format code
```

---

**Status:** ✅ Production-Ready | **License:** MIT
