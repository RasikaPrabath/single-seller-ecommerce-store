/**
 * Home Page
 * Main landing page with featured products and hero section
 */
const Home = () => {
  return (
    <div className="container-custom py-12">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-12 text-white mb-16">
        <h1 className="text-5xl font-bold mb-4">Welcome to ecommerce-store</h1>
        <p className="text-xl mb-8">
          Discover amazing products at unbeatable prices. Your one-stop shop for quality items.
        </p>
        <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition">
          Shop Now
        </button>
      </div>

      {/* Featured Products Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8">Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Product cards will be rendered here */}
          <div className="bg-white rounded-lg shadow-md p-4">
            <div className="bg-gray-200 h-200 rounded mb-4 flex items-center justify-center">
              <span className="text-gray-400">Product Image</span>
            </div>
            <h3 className="font-bold mb-2">Product Name</h3>
            <p className="text-gray-600 text-sm mb-4">$99.99</p>
            <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
              Add to Cart
            </button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {['Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Toys'].map((category) => (
            <div key={category} className="bg-gray-100 rounded-lg p-6 text-center hover:bg-gray-200 cursor-pointer transition">
              <p className="font-bold">{category}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
