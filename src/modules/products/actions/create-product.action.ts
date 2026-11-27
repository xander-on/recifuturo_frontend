import { backendApi } from "@/config/api/backend-api";

export interface CreateProductPriceRequest {
  priceLow?: number | null;
  priceNormal?: number | null;
  priceHigh?: number | null;
  unitMeasureId: string;
}

export interface CreateProductRequest {
  name: string;
  price: CreateProductPriceRequest;
}

export const createProductAction = async (payload: CreateProductRequest) => {
  const { data } = await backendApi.post<{ id: string }>("/products", payload);
  return data;
};
