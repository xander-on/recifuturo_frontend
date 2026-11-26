import { backendApi } from "@/config/api/backend-api";
import type { GetProductsResponse } from "../types/product.response";
import { GetProductsMapper } from "../types/product.mapper";

export const getProductsAction = async () => {

  const { data } = await backendApi.get<GetProductsResponse>("/products", {
    params: {
      page: 1, 
      size: 20 
    },
  });

  return GetProductsMapper.toDomain(data);  
};
