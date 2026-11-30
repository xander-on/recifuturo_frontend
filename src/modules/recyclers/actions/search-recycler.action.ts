import { backendApi } from "@/config/api/backend-api";
import type { GetRecyclersResponse } from "../types/recyclersResponse";
import type { Recycler } from "../types/recycler.interface";

export interface FilterSearchRecyclers{
  id ?: string
}


export const searchRecyclerAction = async (filters:FilterSearchRecyclers):Promise<Recycler | null> => {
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
