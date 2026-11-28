import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { ProductResponse } from "../types/product.response";

export interface Prices {
  priceLow    : string;
  priceNormal : string;
  priceHigh   : string;
}

export interface ProductFormData {
  id     : string;
  name   : string;
  unit   : string;
  prices : Prices;
}

export interface UpdateProductData extends ProductFormData {
  original : ProductFormData | null;
}

type PriceValueField = "priceLow" | "priceNormal" | "priceHigh";

interface UpdateProductStore extends UpdateProductData {
  setName  : (name: string) => void;
  setUnit  : (unitId: string) => void;
  setPrice : (field: PriceValueField, value: string) => void;
  hydrate  : (product: ProductResponse) => void;
  reset    : () => void;
}

const emptyPrices:Prices = {
  priceLow    : "",
  priceNormal : "",
  priceHigh   : "",
};

const form:UpdateProductData = {
  id       : "",
  name     : "",
  unit     : "",
  prices   : emptyPrices,
  original : null,
};

const pricesFromProduct = (product: ProductResponse): Prices => ({
  priceLow    : String(product.price.priceLow ?? ""),
  priceNormal : String(product.price.priceNormal ?? ""),
  priceHigh   : String(product.price.priceHigh ?? ""),
});

const cloneProductFormData = (data: ProductFormData): ProductFormData => ({
  ...data,
  prices: { ...data.prices },
});

export const useUpdateProductStore = create<UpdateProductStore>()(
  devtools(
    (set) => ({
      ...form,

      setName: (name) => set({ name }, false, "setName"),

      setUnit: (unit) => set({ unit }, false, "setUnit"),

      setPrice: (field, value) =>
        set(
          (s) => ({
            prices: { ...s.prices, [field]: value },
          }),
          false,
          "setPrice",
        ),

      hydrate: (product) => {
        const data:ProductFormData = {
          id     : product.id,
          name   : product.name,
          unit   : product.price.unitMeasure?.id ?? "",
          prices : pricesFromProduct(product),
        };

        set(
          {
            ...data,
            original: cloneProductFormData(data),
          },
          false,
          "hydrate",
        );
      },

      reset: () => set(form, false, "reset"),
    })
  ),
);
