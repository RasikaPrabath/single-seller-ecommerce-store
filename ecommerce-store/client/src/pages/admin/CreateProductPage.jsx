import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Upload } from "lucide-react";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import toast from "react-hot-toast";
import { createProduct } from "../../services/productService";

const schema = z.object({
  name: z.string().min(3, "Product name must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z
    .string()
    .refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) > 0, "Price must be greater than 0"),
  originalPrice: z.string().optional(),
  category: z.string().min(1, "Category is required"),
  stock: z
    .string()
    .refine((val) => !isNaN(parseInt(val)) && parseInt(val) >= 0, "Stock must be a non-negative number"),
  sku: z.string().optional(),
  isFeatured: z.boolean().optional(),
});

export const CreateProductPage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isLoading, setIsLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const { register, handleSubmit, formState: { errors }, watch } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      isFeatured: false,
    },
  });

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image must be smaller than 5MB");
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        setImagePreview(event.target?.result);
        setImageFile(file);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data) => {
    if (!imageFile) {
      toast.error("Please select a product image");
      return;
    }

    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("description", data.description);
      formData.append("price", data.price);
      formData.append("originalPrice", data.originalPrice || "");
      formData.append("category", data.category);
      formData.append("stock", data.stock);
      formData.append("sku", data.sku || "");
      formData.append("isFeatured", data.isFeatured);
      formData.append("file", imageFile);

      const response = await createProduct(formData);

      toast.success("Product created successfully!");

      // Invalidate all product-related queries to refetch updated lists
      queryClient.invalidateQueries({ queryKey: ["products"] });

      // Redirect to products page after successful creation
      navigate("/admin/products");
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to create product";
      toast.error(message);
      console.error("Error creating product:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6">
      <button
        onClick={() => navigate("/admin/products")}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
      >
        <ArrowLeft size={18} />
        Back to Products
      </button>

      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Add New Product</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Product Name */}
          <Input
            label="Product Name"
            placeholder="Enter product name"
            {...register("name")}
            error={errors.name?.message}
            disabled={isLoading}
          />

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              placeholder="Enter product description"
              {...register("description")}
              disabled={isLoading}
              rows={4}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 ${
                errors.description ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
            )}
          </div>

          {/* Price and Original Price */}
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Price"
              type="number"
              step="0.01"
              placeholder="0.00"
              {...register("price")}
              error={errors.price?.message}
              disabled={isLoading}
            />
            <Input
              label="Original Price (Optional)"
              type="number"
              step="0.01"
              placeholder="0.00"
              {...register("originalPrice")}
              error={errors.originalPrice?.message}
              disabled={isLoading}
            />
          </div>

          {/* Category and Stock */}
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Category"
              placeholder="Enter category"
              {...register("category")}
              error={errors.category?.message}
              disabled={isLoading}
            />
            <Input
              label="Stock"
              type="number"
              placeholder="0"
              {...register("stock")}
              error={errors.stock?.message}
              disabled={isLoading}
            />
          </div>

          {/* SKU */}
          <Input
            label="SKU (Optional)"
            placeholder="Stock Keeping Unit"
            {...register("sku")}
            error={errors.sku?.message}
            disabled={isLoading}
          />

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Product Image</label>
            <div className="flex items-center justify-center w-full">
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition">
                {imagePreview ? (
                  <div className="w-full h-full relative">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload size={32} className="text-gray-400 mb-2" />
                    <p className="text-sm text-gray-500">Click to upload or drag and drop</p>
                    <p className="text-xs text-gray-400">PNG, JPG, GIF up to 5MB</p>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  disabled={isLoading}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Featured Checkbox */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="isFeatured"
              {...register("isFeatured")}
              disabled={isLoading}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded cursor-pointer"
            />
            <label htmlFor="isFeatured" className="text-sm font-medium text-gray-700 cursor-pointer">
              Featured Product
            </label>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <Button
              type="button"
              variant="secondary"
              fullWidth
              disabled={isLoading}
              onClick={() => navigate("/admin/products")}
            >
              Cancel
            </Button>
            <Button type="submit" fullWidth loading={isLoading}>
              Create Product
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
