import { backendApi } from "@/config/api/backend-api";
import type { GetRecyclersResponse } from "../types/recyclersResponse";
import { GetRecyclerMapper } from "../types/recycler.mapper";

export const getRecyclersAction = async () => {
  const { data } = await backendApi.get<GetRecyclersResponse>("/recyclers",{
    params:{
      page:1,
      size:20
    }
  });
  return GetRecyclerMapper.toDomain(data);
};
