import { productsApi } from "../api/products.api";
import type { ProductResponse } from "../types/productsResponse";

export interface Productfilters{
  id     ?: string,
  name   ?: string,
  status ?: string
}

export const getProductsFilteredAction = async(filters?: Productfilters) => {
  const { data } = await productsApi.get<ProductResponse[]>(``,{ params: filters });
  return data;
}