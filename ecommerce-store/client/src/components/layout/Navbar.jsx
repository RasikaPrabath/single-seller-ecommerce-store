import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useCart } from '../../hooks/useCart'

/**
 * Navbar Component
 * Main navigation component with links to store pages and user menu
 */
const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth()
  const { totalQuantity } = useCart()

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container-custom flex items-center justify-between py-4">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-600">
          ecommerce-store
        </Link>

        {/* Main Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="hover:text-blue-600 transition">
            Home
          </Link>
          <Link to="/shop" className="hover:text-blue-600 transition">
            Shop
          </Link>
          <Link to="/about" className="hover:text-blue-600 transition">
            About
          </Link>
          <Link to="/contact" className="hover:text-blue-600 transition">
            Contact
          </Link>
        </div>

        {/* Right Side - User Actions */}
        <div className="flex items-center gap-4">
          {/* Cart */}
          <Link to="/cart" className="relative">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {totalQuantity > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs">
                {totalQuantity}
              </span>
            )}
          </Link>

          {/* Auth Links */}
          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <Link to="/account" className="hover:text-blue-600">
                {user?.name || 'Account'}
              </Link>
              <button
                onClick={logout}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/login" className="hover:text-blue-600">
                Login
              </Link>
              <Link to="/register" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
