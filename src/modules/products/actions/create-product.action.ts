import { backendApi } from "@/config/api/backend-api";

export interface CreateProductPricesRequest {
  unitMeasureId  : string;
  priceNormal    : number | null;
  priceLow      ?: number | null;
  priceHigh     ?: number | null;
}

export interface CreateProductRequest {
  name   : string;
  prices : CreateProductPricesRequest;
}

export const createProductAction = async (payload: CreateProductRequest) => {
  const { data } = await backendApi.post<{ id: string }>("/products", payload);
  return data;
};
