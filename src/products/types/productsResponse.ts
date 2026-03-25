



export interface ProductResponse {
  id     : string;
  name   : string;
  status : string;
  prices : Price[];
}

export interface Price {
  value:       number;
  unitMeasure: string;
}
