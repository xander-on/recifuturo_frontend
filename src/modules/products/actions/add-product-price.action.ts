import { backendApi } from "@/config/api/backend-api";

export interface AddProductPriceRequest {
  unitMeasureId: string;
  valueA?: number | null;
  valueB?: number | null;
  valueC?: number | null;
  valueD?: number | null;
}

export const addProductPriceAction = async (
  productId: string,
  payload: AddProductPriceRequest,
) => {
  const { data } = await backendApi.post<{ id: string }>(
    `/products/${productId}/prices`,
    payload,
  );
  return data;
};
