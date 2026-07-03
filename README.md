# 🛒 Single-Seller E-commerce Store – Full Project Overview

A production-ready full-stack MERN (MongoDB, Express, React, Node.js) monorepo for a single-seller e-commerce platform. This project demonstrates a complete online store with product management, shopping cart, secure payments via Stripe, user authentication, and an admin dashboard.

---

## 📋 What This Project Does

This is a **complete e-commerce platform** designed for a single seller to manage and sell products online. It includes:

- **Public storefront** with product catalog, filtering, and search
- **Shopping cart and checkout** with Stripe payment integration
- **User authentication** with JWT-based sessions and refresh tokens
- **Order management** with order history and status tracking
- **Product reviews and ratings**
- **Admin dashboard** for product and order management
- **Responsive UI** with modern design and animations
- **Security features** including password encryption, rate limiting, and secure headers

---

## 🏗️ Architecture & Stack

### Stack
- **Language(s):** JavaScript (100% — Node.js + React)
- **Frontend Framework:** React 18 + Vite + Redux Toolkit
- **Backend Framework:** Express.js + Node.js
- **Database:** MongoDB (Atlas) + Mongoose ODM
- **State Management:** Redux Toolkit (frontend), Node sessions (backend)
- **Payments:** Stripe API
- **File Uploads:** Multer + Cloudinary
- **HTTP Client:** Axios
- **Authentication:** JWT (JSON Web Tokens) + bcrypt
- **Styling:** Tailwind CSS + Framer Motion
- **Form Handling:** React Hook Form + Zod validation
- **Data Fetching:** TanStack React Query

### Notable Libraries & Tools
- **Frontend:** `@reduxjs/toolkit`, `react-redux`, `@tanstack/react-query`, `react-router-dom`, `lucide-react`, `framer-motion`
- **Backend:** `mongoose`, `jsonwebtoken`, `bcrypt`, `multer`, `cloudinary`, `stripe`, `express-rate-limit`, `helmet`, `morgan`
- **Development:** `nodemon`, `concurrently`, `eslint`, `prettier`

---

## 📁 Directory Structure

```
ecommerce-store/
├── client/                      # React frontend application
│   ├── src/
│   │   ├── components/          # Reusable UI components (Navbar, Footer, CartDrawer, etc.)
│   │   ├── pages/               # Page components organized by feature
│   │   │   ├── auth/            # Login & Registration pages
│   │   │   ├── shop/            # Product listing & details
│   │   │   ├── cart/            # Cart & checkout pages
│   │   │   ├── account/         # User profile & order history
│   │   │   └── admin/           # Admin dashboard
│   │   ├── store/               # Redux store configuration & slices
│   │   ├── services/            # API calls & external service integrations
│   │   ├── utils/               # Helper functions & utilities
│   │   ├── App.jsx              # Main app router and layout
│   │   └── main.jsx             # React entry point
│   ├── package.json
│   └── vite.config.js
│
├── server/                      # Express backend API
│   ├── src/
│   │   ├── routes/              # API endpoints organized by resource
│   │   │   ├── authRoutes.js    # /api/auth endpoints
│   │   │   ├── productRoutes.js # /api/products endpoints
│   │   │   ├── cartRoutes.js    # /api/cart endpoints
│   │   │   ├── orderRoutes.js   # /api/orders endpoints
│   │   │   └── reviewRoutes.js  # /api/reviews endpoints
│   │   ├── models/              # Mongoose schemas (User, Product, Order, Review, Cart)
│   │   ├── controllers/         # Business logic for each route
│   │   ├── middleware/          # Authentication, validation, error handling
│   │   ├── config/
│   │   │   └── database.js      # MongoDB connection configuration
│   │   └── app.js               # Express app setup & middleware
│   ├── server.js                # Server entry point
│   ├── package.json
│   └── nodemon.json             # Nodemon configuration
│
├── .github/
│   └── workflows/               # CI/CD pipelines (if any)
├── package.json                 # Monorepo root configuration
├── README.md                    # Original README
└── .gitignore
```

---

## 🔄 How It Works

### Request Flow
1. **Frontend (React)** — User interacts with the UI (browse products, add to cart, checkout)
2. **API Call (Axios)** — React sends HTTP requests to backend endpoints
3. **Backend (Express)** — Receives requests, validates data, queries MongoDB
4. **Database (MongoDB)** — Stores and retrieves user, product, order, and review data
5. **Response** — Backend returns JSON; frontend updates Redux state and UI

### Data Flow
- **Authentication:** User logs in → JWT token stored in cookies → included in all subsequent requests
- **Shopping Cart:** Items stored in Redux state → persisted on checkout → converted to Order
- **Payments:** Stripe integration handled on frontend (secure client-side tokenization)
- **Orders:** Created in MongoDB → user can view history and details

### Key Runtime Features
- **Middleware Chain:** CORS → Security Headers (Helmet) → Logging (Morgan) → JSON Parser → Authentication
- **Protected Routes:** Frontend uses `ProtectedRoute` wrapper; backend validates JWT on protected endpoints
- **Admin-Only Access:** Checked on both frontend and backend (role-based access)
- **Database-First:** MongoDB schemas define data structure; Mongoose handles validation

---

## 🚀 How to Run It

### Prerequisites
- **Node.js** v16 or higher
- **npm** or **yarn**
- **MongoDB** connection (local or MongoDB Atlas cloud)
- **Stripe Account** with API keys (test keys work for development)
- **Cloudinary Account** for image hosting (optional, for production)

### Quick Start

#### 1. Clone & Install Dependencies
```bash
git clone <repository-url>
cd ecommerce-store

# Install root dependencies
npm install

# Install client dependencies
cd client && npm install && cd ..

# Install server dependencies
cd server && npm install && cd ..
```

#### 2. Setup Environment Variables
```bash
# Backend environment
cp server/.env.example server/.env

# Frontend environment
cp client/.env.example client/.env
```

**Backend (.env) must include:**
```
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/ecommerce
JWT_SECRET=your_jwt_secret_key
PORT=5001
CLIENT_URL=http://localhost:3002
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLIC_KEY=pk_test_...
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
NODE_ENV=development
```

**Frontend (.env) must include:**
```
VITE_API_URL=http://localhost:5001
VITE_STRIPE_PUBLIC_KEY=pk_test_...
```

#### 3. Start Development Servers

**Option A: Start both in parallel (from root)**
```bash
npm run dev
```
- Backend will start on `http://localhost:5001`
- Frontend will start on `http://localhost:3002`

**Option B: Start separately**
```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

#### 4. Access the Application
- **Frontend:** Open `http://localhost:3002` in your browser
- **API Health Check:** `http://localhost:5001/api/health`

### Other Available Commands

**Frontend:**
```bash
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

**Backend:**
```bash
npm start          # Run production build
npm run lint       # Run ESLint
npm run test       # Run Jest tests
```

**Root (Monorepo):**
```bash
npm run build      # Build both client and server
npm run lint       # Lint both client and server
npm run format     # Format code with Prettier
```

---

## 📡 API Endpoints

All endpoints are prefixed with `/api`. The backend validates all incoming requests and returns JSON responses.

### Authentication (`/api/auth`)
- `POST /register` — Create a new user account
- `POST /login` — Log in and receive JWT token
- `POST /logout` — Clear session
- `POST /refresh` — Refresh JWT token
- `GET /me` — Get current user info (protected)

### Products (`/api/products`)
- `GET /` — List all products (with filtering, sorting, pagination)
- `GET /:slug` — Get product details
- `POST /` — Create product (admin only)
- `PUT /:id` — Update product (admin only)
- `DELETE /:id` — Delete product (admin only)

### Cart (`/api/cart`)
- `GET /` — Get user's cart (protected)
- `POST /add` — Add item to cart (protected)
- `PUT /update` — Update cart item quantity (protected)
- `DELETE /remove/:id` — Remove item from cart (protected)

### Orders (`/api/orders`)
- `POST /create` — Create new order (protected)
- `GET /` — List user's orders (protected)
- `GET /:id` — Get order details (protected)
- `GET /admin/all` — List all orders (admin only)
- `PUT /:id/status` — Update order status (admin only)

### Reviews (`/api/reviews`)
- `POST /` — Add product review (protected)
- `GET /:productId` — Get reviews for product
- `DELETE /:id` — Delete review (protected)

---

## 🔐 Security Features

- **JWT Authentication:** Tokens stored in HTTP-only cookies
- **Password Encryption:** bcrypt with 10 salt rounds
- **CORS Protection:** Configured for specific origin
- **Security Headers:** Helmet.js for HTTP security headers
- **Rate Limiting:** Express rate-limit on sensitive endpoints
- **Input Validation:** Express-validator on all inputs
- **Error Handling:** Global error handler prevents information leaks
- **Environment Variables:** Sensitive data stored in `.env` files (not in code)
- **Refresh Tokens:** JWT refresh mechanism for session security

---

## 📦 Deployment

### Frontend (Vercel / Netlify)
1. Push code to GitHub
2. Connect repository to Vercel/Netlify
3. Set environment variables in platform settings
4. Platform automatically deploys on push to main branch

**Deployment URL:** Your custom domain or auto-generated `.vercel.app` / `.netlify.app`

### Backend (Render / Railway / Heroku)
1. Create account on chosen platform
2. Connect GitHub repository
3. Set environment variables (MONGO_URI, JWT_SECRET, etc.)
4. Platform deploys on push or manually triggered
5. Backend API accessible at platform-provided URL

**Example:** `https://your-app.onrender.com`

### Database (MongoDB Atlas)
- Already cloud-hosted; just configure connection string in backend `.env`
- Free tier allows up to 512 MB storage

---

## 📝 Project Features

### User-Facing Features
- ✅ Browse and search products
- ✅ Filter products by category, price, rating
- ✅ View product details, images, and reviews
- ✅ Add products to cart (persistent)
- ✅ Checkout with Stripe payment
- ✅ Create account and manage profile
- ✅ View order history
- ✅ Leave and read product reviews
- ✅ Responsive design (mobile, tablet, desktop)

### Admin Features
- ✅ Dashboard with sales analytics
- ✅ Manage products (create, edit, delete)
- ✅ Upload product images to Cloudinary
- ✅ View all orders
- ✅ Update order status
- ✅ View customer reviews

### Technical Features
- ✅ Monorepo with npm workspaces
- ✅ Hot reload in development
- ✅ Redux state management
- ✅ Form validation with Zod
- ✅ API error handling
- ✅ Loading states & toast notifications
- ✅ Tailwind CSS responsive design
- ✅ Framer Motion animations

---

## 🛠️ Development Tips

### Common Tasks

**Add a new page:**
1. Create component in `client/src/pages/`
2. Add route in `client/src/App.jsx`
3. Add navigation link in `client/src/components/layout/Navbar.jsx`

**Add a new API endpoint:**
1. Create route handler in `server/src/routes/`
2. Create/update model in `server/src/models/`
3. Create controller in `server/src/controllers/`
4. Add middleware (validation, auth) as needed
5. Test with Postman or `curl`

**Connect frontend to new API:**
1. Create API service in `client/src/services/`
2. Use `axios` to call endpoint
3. Dispatch Redux action or use React Query
4. Handle loading/error states in component

### Debugging
- **Frontend:** Open browser DevTools (F12) → Console, Redux DevTools extension
- **Backend:** Check logs in terminal, use `console.log()` or debugger
- **Database:** Use MongoDB Atlas web UI or Compass GUI

### Code Quality
- Run `npm run lint` to check for issues
- Run `npm run format` to auto-format code
- Write meaningful commit messages

---

## 📚 Key Files to Know

| File | Purpose |
|------|---------|
| `server/server.js` | Server entry point; starts Express and connects to DB |
| `server/src/app.js` | Express app configuration and middleware setup |
| `server/src/config/database.js` | MongoDB connection logic |
| `client/src/App.jsx` | Main router; defines all routes and layout |
| `client/src/main.jsx` | React entry point; sets up Redux, React Query, Router |
| `ecommerce-store/package.json` | Monorepo configuration with workspaces |
| `.env.example` | Template for environment variables (copy and fill in) |
| `README.md` | Original project README with quick start |

---

## ❓ Try Asking

1. **"How do I add a new product category filter to the shop page?"**
   - Look at `client/src/pages/shop/ProductListPage.jsx` and the ProductRoutes API.

2. **"How are orders processed and stored in the database?"**
   - Check `server/src/models/Order.js` schema and `server/src/controllers/orderController.js` logic.

3. **"How does user authentication and JWT refresh work?"**
   - See `server/src/routes/authRoutes.js` and `client/src/store/slices/authSlice.js`.

4. **"How can I customize the checkout flow or add coupon codes?"**
   - Modify `client/src/pages/cart/CheckoutPage.jsx` and update order creation logic in backend.

5. **"How do I connect to MongoDB Atlas and test the database?"**
   - Update `MONGO_URI` in `.env` with your Atlas connection string; use MongoDB Compass to inspect collections.

---

## 📞 Support & Contact

For issues or questions:
- Check the original `README.md` for quick start instructions
- Review this overview for architecture and file structure
- Inspect the code comments in key files
- Email: support@ecommerce-store.com

---

## 📄 License

MIT License — See `LICENSE` file for details.

---

**Last Updated:** July 2026  
**Project Status:** Production-Ready ✅
