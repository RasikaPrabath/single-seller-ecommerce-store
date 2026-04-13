/**
 * ProductList Page
 * Displays all products with filtering and sorting options
 */
const ProductList = () => {
  return (
    <div className="container-custom py-12">
      <h1 className="text-3xl font-bold mb-8">Shop All Products</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar - Filters */}
        <aside className="md:col-span-1">
          <div className="space-y-6">
            <div>
              <h3 className="font-bold mb-3">Categories</h3>
              <div className="space-y-2"></div>
            </div>
            
            <div>
              <h3 className="font-bold mb-3">Price Range</h3>
              {/* Price range filter */}
            </div>

            <div>
              <h3 className="font-bold mb-3">Rating</h3>
              {/* Rating filter */}
            </div>
          </div>
        </aside>

        {/* Main Content - Products Grid */}
        <main className="md:col-span-3">
          <div className="mb-6 flex justify-between items-center">
            <p className="text-gray-600">Showing 0 products</p>
            <select className="px-4 py-2 border rounded">
              <option>Sort by: Relevance</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Product cards will be rendered here */}
          </div>
        </main>
      </div>
    </div>
  )
}

export default ProductList
