import { backendApi } from "@/config/api/backend-api";

export interface UpdatePriceRequest {
  unitMeasureId ?: string | null;
  priceNormal   ?: number | null;
  priceLow      ?: number | null;
  priceHigh     ?: number | null;
}

export interface UpdateProductRequest {
  id      : string
  name   ?: string;
  prices ?: UpdatePriceRequest;
}

export const updateProductAction = async (payload: UpdateProductRequest) => {
  const { data } = await backendApi.patch<{ id: string }>(`/products/${payload.id}`, payload);
  return data;
};
