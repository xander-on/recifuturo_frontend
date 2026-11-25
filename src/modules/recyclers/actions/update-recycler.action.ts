import { backendApi } from "@/config/api/backend-api";
import type { RecyclerResponse } from "../types/recyclersResponse";

export interface UpdateRecyclerRequest {
  ci?: string | null;
  name?: string;
  alias?: string | null;
  gender?: number;
}

export const updateRecyclerAction = async (
  id: string,
  payload: UpdateRecyclerRequest,
) => {
  const { data } = await backendApi.patch<{ id: string } | RecyclerResponse>(
    `/recyclers/${id}`,
    payload,
  );
  return data;
};
