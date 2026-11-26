import { backendApi } from "@/config/api/backend-api";
import type { GetProductsResponse } from "../types/product.response";


export interface FilterSearchProducts{
  id ?: string
}

export const searchProductAction = async (filters:FilterSearchProducts) => {
  const { data } = await backendApi.get<GetProductsResponse>("/products", {
    params: {
      id:filters.id, 
      page: 1, 
      size: 20 
    },
  });

  if(data.total < 1) return null;

  return data.data[0];
};
