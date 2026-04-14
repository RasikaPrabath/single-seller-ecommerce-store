import { useParams, Link } from "react-router-dom";
import { Button } from "../../components/ui/Button";

export const OrderDetailPage = () => {
  const { id } = useParams();

  const order = {
    id,
    date: "April 14, 2026",
    status: "Delivered",
    items: [
      { name: "Product 1", price: 99.99, quantity: 1 },
      { name: "Product 2", price: 49.99, quantity: 2 },
    ],
    total: 199.99,
    shipping: { address: "123 Main St", city: "New York", zip: "10001" },
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/account/orders" className="text-blue-600 hover:text-blue-700 mb-6 inline-block">
        ← Back to orders
      </Link>

      <h1 className="text-3xl font-bold text-gray-900 mb-8">Order {order.id}</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Items */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Items</h2>
            <div className="space-y-4">
              {order.items.map((item, i) => (
                <div key={i} className="flex justify-between pb-4 border-b border-gray-200 last:border-b-0">
                  <div>
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-600">x{item.quantity}</p>
                  </div>
                  <p className="font-medium text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Shipping address</h2>
            <p className="text-gray-600">{order.shipping.address}</p>
            <p className="text-gray-600">{order.shipping.city}, {order.shipping.zip}</p>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-gray-50 rounded-lg p-6 h-fit">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Order summary</h2>
          <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
            <div className="flex justify-between">
              <span className="text-gray-600">Status</span>
              <span className="text-green-600 font-medium">{order.status}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Order date</span>
              <span className="text-gray-900">{order.date}</span>
            </div>
          </div>
          <div className="flex justify-between text-lg font-semibold text-gray-900 mb-6">
            <span>Total</span>
            <span>${order.total.toFixed(2)}</span>
          </div>
          <Button fullWidth variant="outline">Track shipment</Button>
        </div>
      </div>
    </div>
  );
};
