import { backendApi } from "@/config/api/backend-api";
import type { GetRecyclersResponse, RecyclerResponse } from "../types/recyclersResponse";

export interface FilterSearchRecyclers{
  id ?: string
}


export const searchRecyclerAction = async (filters:FilterSearchRecyclers) => {
  const { data } = await backendApi.get<GetRecyclersResponse>("/recyclers", {
    params: {
      id:filters.id, 
      page: 1, 
      size: 20 
    },
  });

  if(data.total < 1) return null;
  return data.data[0];
};
