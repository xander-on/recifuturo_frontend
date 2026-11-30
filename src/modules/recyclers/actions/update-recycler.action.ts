import { backendApi } from "@/config/api/backend-api";

export interface UpdateRecyclerRequest {
  id      : string
  ci     ?: string | null;
  name   ?: string;
  alias  ?: string | null;
  gender ?: number;
}

export const updateRecyclerAction = async (
  payload: UpdateRecyclerRequest,
) => {
  const { data } = await backendApi.patch<{ id: string }>(
    `/recyclers/${payload.id}`,
    payload,
  );
  return data;
};
