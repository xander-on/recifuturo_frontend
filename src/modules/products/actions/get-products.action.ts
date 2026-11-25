import { backendApi } from "@/config/api/backend-api";
import type { GetProductsResponse } from "../types/productsResponse";

export const getProductsAction = async () => {
  const { data } = await backendApi.get<GetProductsResponse>("/products", {
    params: { page: 1, size: 100 },
  });
  return data;
};
