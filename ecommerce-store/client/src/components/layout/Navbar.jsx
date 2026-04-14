import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, Search, User, Menu, LogOut, LayoutDashboard } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { useCart } from "../../hooks/useCart";
import { useState } from "react";

export const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { count, toggleCart } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="text-xl font-bold text-gray-900 tracking-tight">
            luxe<span className="text-brand-600">.</span>
          </Link>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/products" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Shop</Link>
            <Link to="/products?category=new" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">New arrivals</Link>
            <Link to="/products?featured=true" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Featured</Link>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-1">
            <Link to="/search" className="btn-ghost p-2.5">
              <Search size={20} />
            </Link>

            {/* Cart button */}
            <button onClick={toggleCart} className="btn-ghost p-2.5 relative">
              <ShoppingBag size={20} />
              {count > 0 && (
                <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-gray-900 text-white text-[10px] flex items-center justify-center font-medium">
                  {count > 9 ? "9+" : count}
                </span>
              )}
            </button>

            {/* User menu */}
            {isAuthenticated ? (
              <div className="relative ml-1">
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="flex items-center gap-2 btn-ghost px-3 py-2"
                >
                  <div className="h-7 w-7 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-medium">
                    {user.name[0].toUpperCase()}
                  </div>
                  <span className="hidden md:block text-sm font-medium text-gray-700">
                    {user.name.split(" ")[0]}
                  </span>
                </button>

                {menuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-52 card py-1 shadow-lg animate-slide-down">
                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <LayoutDashboard size={16} /> Admin dashboard
                      </Link>
                    )}
                    <Link
                      to="/account/profile"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      <User size={16} /> My account
                    </Link>
                    <hr className="my-1 border-gray-100" />
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut size={16} /> Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="btn-primary ml-2 px-4 py-2 text-sm">
                Sign in
              </Link>
            )}

            <button onClick={() => {}} className="btn-ghost p-2.5 md:hidden">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};