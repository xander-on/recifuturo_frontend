import type { UnitMeasure } from "@/modules/unit-measures/types/unit-measure.interface";

export interface ProductPrice{
  id          : string;
  valueA      : number | null;
  valueB      : number | null;
  valueC      : number | null;
  valueD      : number | null;
  unitMeasure : UnitMeasure | null;
}

export interface Product {
  id       : string;
  name     : string;
  isActive : boolean;
  prices   : ProductPrice[];
}

export interface GetProducts {
  data  : Product[];
  page  : number;
  size  : number;
  total : number;
}
