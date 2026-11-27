import { backendApi } from "@/config/api/backend-api";

export interface CreateRecyclerRequest {
  ci    ?:  string | null;
  name   :  string;
  alias  ?: string | null;
  gender :  number;
}

export const createRecyclerAction = async (payload: CreateRecyclerRequest) => {
  const { data } = await backendApi.post<{ id: string }>("/recyclers", payload);
  return data;
};
