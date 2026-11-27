import type { GetRecyclers, Recycler } from "./recycler.interface";
import type { GetRecyclersResponse, RecyclerResponse } from "./recyclersResponse";


export class RecyclerMapper{
  static toDomain(recycler:RecyclerResponse):Recycler{
    const {id, ci, name, alias, gender} = recycler;

    return{
      id,
      ci,
      name,
      alias,
      gender
    }
  }
}


export class GetRecyclerMapper{
  static toDomain(getRecycler:GetRecyclersResponse):GetRecyclers{
    const {data, page, size, total} = getRecycler;

    return{
      data: data.map(RecyclerMapper.toDomain),
      page,
      size,
      total
    }
  }
}