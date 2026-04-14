import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../../store/slices/authSlice";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import toast from "react-hot-toast";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export const RegisterPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoading, error, user } = useSelector((state) => state.auth);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  // Show errors
  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const onSubmit = async (data) => {
    const { name, email, password, confirmPassword } = data;
    try {
      const result = await dispatch(registerUser({ name, email, password, confirmPassword })).unwrap();
      toast.success("Account created successfully!");
      navigate("/");
    } catch (err) {
      // Error is already handled in useEffect
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="text-2xl font-bold text-gray-900">
            luxe<span className="text-brand-600">.</span>
          </Link>
          <h1 className="text-xl font-semibold text-gray-900 mt-6 mb-1">Create your account</h1>
          <p className="text-sm text-gray-500">Start shopping in seconds</p>
        </div>

        <div className="card p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <Input 
              label="Full name" 
              placeholder="John Doe" 
              error={errors.name?.message} 
              {...register("name")}
              disabled={isLoading}
            />
            <Input 
              label="Email address" 
              type="email" 
              placeholder="you@example.com" 
              error={errors.email?.message} 
              {...register("email")}
              disabled={isLoading}
            />
            <Input 
              label="Password" 
              type="password" 
              placeholder="••••••••" 
              error={errors.password?.message} 
              {...register("password")}
              disabled={isLoading}
            />
            <Input 
              label="Confirm password" 
              type="password" 
              placeholder="••••••••" 
              error={errors.confirmPassword?.message} 
              {...register("confirmPassword")}
              disabled={isLoading}
            />
            <Button 
              type="submit" 
              className="w-full" 
              loading={isLoading}
            >
              Create account
            </Button>
          </form>
          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-gray-900 font-medium hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};