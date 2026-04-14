import { useParams, Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { Button } from "../../components/ui/Button";

export const OrderConfirmPage = () => {
  const { id } = useParams();

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center">
        <CheckCircle size={64} className="text-green-500 mx-auto mb-6" />
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Order confirmed!</h1>
        <p className="text-gray-600 mb-8">Thank you for your order. We'll send you a confirmation email shortly.</p>

        <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
          <p className="text-sm text-gray-600 mb-1">Order number</p>
          <p className="text-xl font-semibold text-gray-900">{id}</p>
        </div>

        <div className="space-y-3">
          <Link to="/account/orders" className="block">
            <Button fullWidth>View order</Button>
          </Link>
          <Link to="/products">
            <Button fullWidth variant="outline">Continue shopping</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
