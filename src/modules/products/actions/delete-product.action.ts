import { backendApi } from "@/config/api/backend-api";

export const deleteProductAction = async (id: string) => {
  const { data } = await backendApi.delete<{ id: string }>(`/products/${id}`);
  return data;
};
