import { backendApi } from "@/config/api/backend-api";

export interface CreateProductPriceRequest {
  valueA?: number | null;
  valueB?: number | null;
  valueC?: number | null;
  valueD?: number | null;
  unitMeasureId: string;
}

export interface CreateProductRequest {
  name: string;
  prices: CreateProductPriceRequest[];
}

export const createProductAction = async (payload: CreateProductRequest) => {
  const { data } = await backendApi.post<{ id: string }>("/products", payload);
  return data;
};
