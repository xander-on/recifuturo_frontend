import type { UnitMeasureResponse } from "@/modules/unit-measures/types/unit-measure.response";

export interface ProductPriceResponse {
  id          : string;
  priceLow    : number | null;
  priceNormal : number | null;
  priceHigh   : number | null;
  unitMeasure : UnitMeasureResponse | null;
}

export interface ProductResponse {
  id       : string;
  name     : string;
  isActive : boolean;
  price    : ProductPriceResponse;
}

export interface GetProductsResponse {
  data  : ProductResponse[];
  page  : number;
  size  : number;
  total : number;
}
