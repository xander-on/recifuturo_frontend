export interface RecyclerResponse {
  id     : string;
  ci     : string | null;
  name   : string;
  alias  : string | null;
  gender : number;
}



export interface GetRecyclersResponse {
  data  : RecyclerResponse[];
  page  : number;
  size  : number;
  total : number;
}
