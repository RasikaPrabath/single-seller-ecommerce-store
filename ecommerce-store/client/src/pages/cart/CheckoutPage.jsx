import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useCart } from "../../hooks/useCart";
import { useAuth } from "../../hooks/useAuth";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import * as orderService from "../../services/orderService";

export const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm({
    defaultValues: {
      firstName: user?.name?.split(' ')[0] || '',
      lastName: user?.name?.split(' ').slice(1).join(' ') || '',
      email: user?.email || '',
      paymentMethod: 'credit_card',
    }
  });
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState(null);

  const paymentMethod = watch("paymentMethod");

  const onSubmit = async (data) => {
    setIsLoading(true);
    setApiError(null);
    try {
      // Validate required fields
      if (!data.firstName || !data.lastName || !data.address || !data.city || !data.zipCode) {
        throw new Error('Please fill in all required fields');
      }

      if (!data.paymentMethod) {
        throw new Error('Please select a payment method');
      }

      // Prepare order data
      const orderData = {
        items: items.map(item => ({
          product: item.productId,
          quantity: item.quantity,
        })),
        shippingAddress: {
          street: data.address,
          city: data.city,
          state: data.state || "NA",
          zipCode: data.zipCode,
          country: data.country || "NA",
        },
        paymentMethod: data.paymentMethod,
        shippingCost: 0,
        tax: 0,
        discount: 0,
      };

      console.log('📦 Creating order with data:', orderData);

      // Create order
      const response = await orderService.createOrder(orderData);
      console.log('✅ Order created successfully:', response);
      
      const orderId = response.data._id;

      // Clear cart
      await clearCart();
      console.log('🗑️ Cart cleared');

      // Redirect to confirmation page
      navigate(`/order-confirm/${orderId}`);
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || "Failed to create order";
      setApiError(errorMsg);
      console.error("❌ Order creation error:", err);
      console.error("Full error details:", {
        status: err.response?.status,
        data: err.response?.data,
        message: err.message
      });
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

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-xl font-semibold text-gray-900 mb-4">Please log in to checkout</p>
          <Button onClick={() => navigate("/login")}>Go to login</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

      {apiError && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-600 font-medium">❌ {apiError}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-2 space-y-8">
          {/* Shipping */}
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Shipping address</h2>
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="First name"
                {...register("firstName", { required: "First name is required" })}
                error={errors.firstName?.message}
              />
              <Input
                label="Last name"
                {...register("lastName", { required: "Last name is required" })}
                error={errors.lastName?.message}
              />
              <Input
                label="Email"
                type="email"
                defaultValue={user?.email || ""}
                {...register("email", { 
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address"
                  }
                })}
                error={errors.email?.message}
                className="col-span-2"
              />
              <Input
                label="Address"
                {...register("address", { required: "Address is required" })}
                error={errors.address?.message}
                className="col-span-2"
              />
              <Input
                label="City"
                {...register("city", { required: "City is required" })}
                error={errors.city?.message}
              />
              <Input
                label="Zip code"
                {...register("zipCode", { required: "Zip code is required" })}
                error={errors.zipCode?.message}
              />
              <Input
                label="State"
                {...register("state")}
                error={errors.state?.message}
              />
              <Input
                label="Country"
                {...register("country")}
                error={errors.country?.message}
              />
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment method</h2>
            <div className="space-y-3">
              <label className="flex items-center cursor-pointer">
                <input 
                  type="radio" 
                  value="credit_card"
                  {...register("paymentMethod", { required: "Payment method is required" })}
                  className="w-4 h-4"
                />
                <span className="ml-2 text-gray-700">Credit Card</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input 
                  type="radio" 
                  value="paypal"
                  {...register("paymentMethod")}
                  className="w-4 h-4"
                />
                <span className="ml-2 text-gray-700">PayPal</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input 
                  type="radio" 
                  value="bank_transfer"
                  {...register("paymentMethod")}
                  className="w-4 h-4"
                />
                <span className="ml-2 text-gray-700">Bank Transfer</span>
              </label>
            </div>
            {errors.paymentMethod && (
              <p className="text-red-600 text-sm mt-2">{errors.paymentMethod.message}</p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button 
              type="submit" 
              fullWidth 
              size="lg" 
              loading={isLoading} 
              disabled={isLoading}
            >
              {isLoading ? "Creating order..." : "✓ Place order"}
            </Button>
            <Button 
              type="button"
              variant="outline"
              fullWidth
              size="lg"
              onClick={() => window.history.back()}
              disabled={isLoading}
            >
              Back
            </Button>
          </div>
        </form>

        {/* Summary */}
        <div className="bg-gray-50 rounded-lg p-6 h-fit sticky top-24 z-10">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Order summary</h2>
          
          {/* Items */}
          <div className="space-y-3 mb-6 pb-6 border-b border-gray-200 max-h-64 overflow-y-auto">
            {items.map((item) => (
              <div key={item.productId} className="flex justify-between text-sm">
                <span className="text-gray-600">{item.name} x{item.quantity}</span>
                <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="space-y-2 mb-6">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Tax</span>
              <span>$0.00</span>
            </div>
          </div>

          <div className="flex justify-between text-lg font-semibold text-gray-900 pt-6 border-t border-gray-200">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
