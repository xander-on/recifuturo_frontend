import { backendApi } from "@/config/api/backend-api";

export interface UpdateProductPriceRequest {
  unitMeasureId?: string | null;
  priceLow?: number | null;
  priceNormal?: number | null;
  priceHigh?: number | null;
}

export const updateProductPriceAction = async (
  productId: string,
  payload: UpdateProductPriceRequest,
) => {
  const { data } = await backendApi.patch<{ id: string }>(
    `/products/${productId}/price`,
    payload,
  );
  return data;
};
