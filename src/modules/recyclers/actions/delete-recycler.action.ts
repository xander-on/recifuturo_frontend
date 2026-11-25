import { backendApi } from "@/config/api/backend-api";

export const deleteRecyclerAction = async (id: string) => {
  const { data } = await backendApi.delete<{ id: string }>(`/recyclers/${id}`);
  return data;
};
