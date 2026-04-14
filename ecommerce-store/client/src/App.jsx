import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { initializeAuth } from "./store/slices/authSlice";

import { Navbar }         from "./components/layout/Navbar";
import { Footer }         from "./components/layout/Footer";
import { CartDrawer }     from "./components/layout/CartDrawer";
import { ProtectedRoute } from "./components/layout/ProtectedRoute";

import { HomePage }          from "./pages/shop/HomePage";
import { ProductListPage }   from "./pages/shop/ProductListPage";
import { ProductDetailPage } from "./pages/shop/ProductDetailPage";
import { CartPage }          from "./pages/cart/CartPage";
import { CheckoutPage }      from "./pages/cart/CheckoutPage";
import { OrderConfirmPage }  from "./pages/cart/OrderConfirmPage";
import { LoginPage }         from "./pages/auth/LoginPage";
import { RegisterPage }      from "./pages/auth/RegisterPage";
import { ProfilePage }       from "./pages/account/ProfilePage";
import { OrderHistoryPage }  from "./pages/account/OrderHistoryPage";
import { OrderDetailPage }   from "./pages/account/OrderDetailPage";
import { AdminLayout }       from "./pages/admin/AdminLayout";
import { AdminDashboard }    from "./pages/admin/AdminDashboard";
import { AdminProducts }     from "./pages/admin/AdminProducts";
import { CreateProductPage } from "./pages/admin/CreateProductPage";
import { AdminOrders }       from "./pages/admin/AdminOrders";

const HIDE_NAV = ["/login", "/register", "/checkout", "/forgot-password"];

export default function App() {
  const dispatch = useDispatch();
  const { pathname } = useLocation();

  useEffect(() => { dispatch(initializeAuth()); }, []);

  const showNav = !HIDE_NAV.includes(pathname) && !pathname.startsWith("/admin");

  return (
    <div className="flex flex-col min-h-screen">
      {showNav && <Navbar />}
      <CartDrawer />

      <main className="flex-1">
        <Routes>
          {/* Public */}
          <Route path="/"                element={<HomePage />} />
          <Route path="/products"        element={<ProductListPage />} />
          <Route path="/products/:slug"  element={<ProductDetailPage />} />
          <Route path="/cart"            element={<CartPage />} />

          {/* Auth */}
          <Route path="/login"    element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected — user */}
          <Route path="/checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
          <Route path="/order-confirm/:id" element={<ProtectedRoute><OrderConfirmPage /></ProtectedRoute>} />
          <Route path="/account/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          <Route path="/account/orders"  element={<ProtectedRoute><OrderHistoryPage /></ProtectedRoute>} />
          <Route path="/account/orders/:id" element={<ProtectedRoute><OrderDetailPage /></ProtectedRoute>} />

          {/* Admin */}
          <Route path="/admin" element={<ProtectedRoute adminOnly><AdminLayout /></ProtectedRoute>}>
            <Route index        element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="products/create" element={<CreateProductPage />} />
            <Route path="orders"   element={<AdminOrders />} />
          </Route>
        </Routes>
      </main>

      {showNav && <Footer />}
    </div>
  );
}