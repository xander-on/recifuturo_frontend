



export interface ProductResponse {
  id     : string;
  name   : string;
  status : number;
  prices : Price[];
}

export interface Price {
  unitMeasure : string;
  valueA      : number;
  valueB      : number;
  valueC      : number;
  valueD      : number;
}
