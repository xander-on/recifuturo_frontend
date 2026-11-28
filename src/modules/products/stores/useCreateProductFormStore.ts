import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface Prices {
  priceLow   : string;
  priceNormal: string;
  priceHigh  : string;
}

interface CreateProductData {
  name   : string;
  unit   : string;
  prices : Prices;
}

type PriceValueField = "priceLow" | "priceNormal" | "priceHigh";


interface CreateProductStore extends CreateProductData{
  setName  : (name: string) => void;
  setUnit  : (unit: string) => void;
  setPrice : (field: PriceValueField, value: string) => void;
  reset    : () => void;
}


const formInit:CreateProductData = {
  name   : '',
  unit   : '',
  prices : {
    priceLow   : "",
    priceNormal: "",
    priceHigh  : "",
  },
}


export const useCreateProductFormStore = create<CreateProductStore>()(
  devtools(
    (set) => ({
      ...formInit,

      setName: (name) => set({ name }, false, "setName"),
      
      setUnit: (unit) => set( {unit} ,false, "setUnit"),

      setPrice: (field, value) => set(
        (s) => ({
          prices: { ...s.prices, [field]: value },
        }),
        false,
        "setPrice",
      ),

      reset: () => set(formInit, false, "reset"),
    })
  ),
);
