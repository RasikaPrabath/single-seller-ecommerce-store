import { Link } from "react-router-dom";
import { ShoppingBag, X, ArrowRight } from "lucide-react";
import { useCart } from "../../hooks/useCart";
import { Button } from "../../components/ui/Button";

export const CartPage = () => {
  const { items, subtotal, remove, updateQty } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col items-center justify-center min-h-96">
          <ShoppingBag size={48} className="text-gray-400 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">Start shopping to add items to your cart.</p>
          <Link to="/products">
            <Button>Continue shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg border border-gray-200">
            {items.map((item) => (
              <div key={item.product._id} className="p-6 border-b border-gray-200 flex gap-4 last:border-b-0">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-24 h-24 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{item.product.name}</h3>
                  <p className="text-gray-600">${item.product.price}</p>
                </div>
                <div className="flex flex-col items-end gap-4">
                  <button
                    onClick={() => remove(item.product._id)}
                    className="text-gray-400 hover:text-red-600 transition-colors"
                  >
                    <X size={20} />
                  </button>
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => updateQty(item.product._id, item.quantity - 1)}
                      className="px-3 py-1 text-gray-600"
                    >
                      −
                    </button>
                    <span className="px-4 py-1 border-l border-r border-gray-300">{item.quantity}</span>
                    <button
                      onClick={() => updateQty(item.product._id, item.quantity + 1)}
                      className="px-3 py-1 text-gray-600"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="bg-gray-50 rounded-lg p-6 h-fit">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Order summary</h2>
          <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
          </div>
          <div className="flex justify-between text-lg font-semibold text-gray-900 mb-6">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="w-full">
            <Button fullWidth>Proceed to checkout</Button>
          </Link>
          <Link to="/products" className="block text-center mt-4 text-gray-600 hover:text-gray-900 text-sm font-medium">
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
};
