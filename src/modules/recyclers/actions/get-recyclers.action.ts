import { backendApi } from "@/config/api/backend-api";
import type { RecyclerResponse } from "../types/recyclersResponse";

export const getRecyclersAction = async () => {
  const { data } = await backendApi.get<RecyclerResponse[]>("/recyclers");
  return data;
};
