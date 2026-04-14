import { useQuery } from "@tanstack/react-query";
import { getAllProducts } from "../services/productService";

export const useProducts = ({ category = "", search = "", sort = "createdAt", order = "desc", page = 1, limit = 12, featured = false } = {}) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["products", { category, search, sort, order, page, limit, featured }],
    queryFn: async () => {
      const response = await getAllProducts({ 
        category, 
        search, 
        sort, 
        order, 
        page, 
        limit, 
        featured 
      });
      return response.data || response;
    },
  });

  return {
    data: data || { products: [] },
    isLoading,
    error,
  };
};
