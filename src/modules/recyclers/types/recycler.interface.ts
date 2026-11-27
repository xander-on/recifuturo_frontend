


export interface Recycler{
  id     : string;
  ci     : string | null;
  name   : string;
  alias  : string | null;
  gender : number;
}


export interface GetRecyclers{
  data  : Recycler[];
  page  : number;
  size  : number;
  total : number;
}