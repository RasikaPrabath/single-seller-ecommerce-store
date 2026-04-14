import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export const OrderHistoryPage = () => {
  const orders = [
    { id: "ORD-001", date: "April 14, 2026", total: "$199.99", status: "Delivered" },
    { id: "ORD-002", date: "April 10, 2026", total: "$89.99", status: "Shipped" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Your orders</h1>

      <div className="space-y-3">
        {orders.map((order) => (
          <Link key={order.id} to={`/account/orders/${order.id}`}>
            <div className="bg-white rounded-lg border border-gray-200 p-6 hover:border-gray-400 transition-all flex items-center justify-between cursor-pointer">
              <div>
                <p className="font-semibold text-gray-900">{order.id}</p>
                <p className="text-sm text-gray-600">{order.date}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">{order.total}</p>
                <p className={`text-sm ${order.status === "Delivered" ? "text-green-600" : "text-blue-600"}`}>
                  {order.status}
                </p>
              </div>
              <ChevronRight className="text-gray-400" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
