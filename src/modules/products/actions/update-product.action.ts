import { backendApi } from "@/config/api/backend-api";

export interface UpdateProductRequest {
  name?: string;
  isActive?: boolean;
}

export const updateProductAction = async (id: string, payload: UpdateProductRequest) => {
  const { data } = await backendApi.patch<{ id: string }>(`/products/${id}`, payload);
  return data;
};
