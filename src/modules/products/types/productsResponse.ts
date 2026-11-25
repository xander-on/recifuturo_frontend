export interface UnitMeasureResponse {
  id: string;
  name: string;
  isActive: boolean;
  abbreviation: string | null;
}

export interface ProductPriceResponse {
  id: string;
  valueA: number | null;
  valueB: number | null;
  valueC: number | null;
  valueD: number | null;
  unitMeasure: UnitMeasureResponse | null;
}

export interface ProductResponse {
  id: string;
  name: string;
  isActive: boolean;
  prices: ProductPriceResponse[];
}

export interface GetProductsResponse {
  data: ProductResponse[];
  page: number;
  size: number;
  total: number;
}
