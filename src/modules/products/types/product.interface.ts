import type { UnitMeasure } from "@/modules/unit-measures/types/unit-measure.interface";

export interface ProductPrice{
  id          : string;
  priceLow    : number | null;
  priceNormal : number | null;
  priceHigh   : number | null;
  unitMeasure : UnitMeasure | null;
}

export interface Product {
  id       : string;
  name     : string;
  isActive : boolean;
  price    : ProductPrice;
}

export interface GetProducts {
  data  : Product[];
  page  : number;
  size  : number;
  total : number;
}
