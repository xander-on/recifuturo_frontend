import type { ProductResponse } from "@/products/types/productsResponse";
import { productsApi } from "../api/products.api"



export const getProductsAction = async() => {
  const { data } = await productsApi.get<ProductResponse[]>('');
  console.log({data});
  return data;
}