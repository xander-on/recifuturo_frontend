import { backendApi } from "@/config/api/backend-api";

export interface UpdateProductPriceRequest {
  unitMeasureId?: string | null;
  valueA?: number | null;
  valueB?: number | null;
  valueC?: number | null;
  valueD?: number | null;
}

export const updateProductPriceAction = async (
  priceId: string,
  payload: UpdateProductPriceRequest,
) => {
  const { data } = await backendApi.patch<{ id: string }>(
    `/products/prices/${priceId}`,
    payload,
  );
  return data;
};
