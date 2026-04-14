import { AnimatePresence, motion } from "framer-motion";
import { X, ShoppingBag, Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../../hooks/useCart";
import { Button } from "../ui/Button";

export const CartDrawer = () => {
  const { items, count, subtotal, isOpen, toggleCart, remove, updateQty } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={toggleCart}
          />
          <motion.div
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} />
                <h2 className="font-semibold text-gray-900">Cart ({count})</h2>
              </div>
              <button onClick={toggleCart} className="btn-ghost p-2"><X size={18} /></button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag size={48} className="text-gray-200 mb-3" />
                  <p className="font-medium text-gray-900">Your cart is empty</p>
                  <p className="text-sm text-gray-500 mt-1">Add some products to get started</p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item._id} className="flex gap-4">
                    <img
                      src={item.images?.[0]?.url || "/placeholder.png"}
                      alt={item.name}
                      className="h-20 w-20 rounded-xl object-cover bg-gray-100 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                      <p className="text-sm text-gray-500 mt-0.5">${item.price.toFixed(2)}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => item.qty > 1 ? updateQty(item._id, item.qty - 1) : remove(item._id)}
                          className="btn-ghost p-1"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-sm font-medium w-6 text-center">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item._id, Math.min(item.qty + 1, item.stock))}
                          className="btn-ghost p-1"
                        >
                          <Plus size={14} />
                        </button>
                        <button onClick={() => remove(item._id)} className="btn-ghost p-1 ml-auto text-red-500">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-gray-100 px-6 py-5 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <p className="text-xs text-gray-400">Shipping and taxes calculated at checkout</p>
                <Link to="/checkout" onClick={toggleCart}>
                  <Button className="w-full">Proceed to checkout</Button>
                </Link>
                <Link to="/cart" onClick={toggleCart} className="block text-center text-sm text-gray-600 hover:text-gray-900">
                  View full cart
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};