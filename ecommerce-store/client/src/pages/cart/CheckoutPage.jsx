import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useCart } from "../../hooks/useCart";
import { useAuth } from "../../hooks/useAuth";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";

export const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      // Call order service to create order
      // const response = await orderService.createOrder({ ...data, items });
      clearCart();
      navigate("/order-confirm/123");
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-xl font-semibold text-gray-900 mb-4">Your cart is empty</p>
          <Button onClick={() => navigate("/cart")}>Back to cart</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-2 space-y-8">
          {/* Shipping */}
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Shipping address</h2>
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="First name"
                {...register("firstName", { required: "Required" })}
                error={errors.firstName?.message}
              />
              <Input
                label="Last name"
                {...register("lastName", { required: "Required" })}
                error={errors.lastName?.message}
              />
              <Input
                label="Email"
                type="email"
                {...register("email", { required: "Required" })}
                error={errors.email?.message}
                className="col-span-2"
              />
              <Input
                label="Address"
                {...register("address", { required: "Required" })}
                error={errors.address?.message}
                className="col-span-2"
              />
              <Input
                label="City"
                {...register("city", { required: "Required" })}
                error={errors.city?.message}
              />
              <Input
                label="Zip code"
                {...register("zipCode", { required: "Required" })}
                error={errors.zipCode?.message}
              />
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment method</h2>
            <div className="space-y-3">
              <label className="flex items-center cursor-pointer">
                <input type="radio" name="payment" value="card" defaultChecked className="w-4 h-4" />
                <span className="ml-2 text-gray-700">Credit card</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input type="radio" name="payment" value="paypal" className="w-4 h-4" />
                <span className="ml-2 text-gray-700">PayPal</span>
              </label>
            </div>
          </div>

          <Button fullWidth size="lg" loading={isLoading}>
            Place order
          </Button>
        </form>

        {/* Summary */}
        <div className="bg-gray-50 rounded-lg p-6 h-fit">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Order summary</h2>
          <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
            {items.map((item) => (
              <div key={item.product._id} className="flex justify-between text-sm">
                <span>{item.product.name} x{item.quantity}</span>
                <span>${(item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-lg font-semibold text-gray-900">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
