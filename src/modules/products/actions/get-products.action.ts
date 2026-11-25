import type { ProductResponse } from "@/modules/products/types/productsResponse";
import { productsApi } from "../api/products.api"





export const getProductsAction = async() => {
  const { data } = await productsApi.get<ProductResponse[]>('');
  return data;
}