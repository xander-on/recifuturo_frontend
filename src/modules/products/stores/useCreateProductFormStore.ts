import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface PriceForm {
  unitId     : string;
  priceLow   : string;
  priceNormal: string;
  priceHigh  : string;
}

interface CreateProductForm {
  name          : string;
  selectedUnitId: string;
  price         : PriceForm | null;
}

type PriceValueField = "priceLow" | "priceNormal" | "priceHigh";


interface CreateProductStore extends CreateProductForm{
  setName          : (name: string) => void;
  setSelectedUnit  : (unitId: string | null) => void;
  setPriceValue    : (field: PriceValueField, value: string) => void;
  reset            : () => void;
}

const form:CreateProductForm = {
  name          : '',
  selectedUnitId: '',
  price         : null,
}

const emptyPrice = (unitId: string): PriceForm => ({
  unitId,
  priceLow   : "",
  priceNormal: "",
  priceHigh  : "",
});


export const useCreateProductFormStore = create<CreateProductStore>()(
  devtools(
    (set) => ({
      ...form,
      setName: (name) => set({ name }, false, "setName"),
      
      setSelectedUnit: (unitId: string | null) =>
        set(
          (s) => !unitId
            ? { selectedUnitId: "", price: null }
            : {
                selectedUnitId: unitId,
                price: s.price?.unitId === unitId
                  ? s.price
                  : emptyPrice(unitId),
              }
          ,
          false,
          "setSelectedUnit",
        ),


      setPriceValue: (field, value) => set(
        (s) => ({
          price: s.price ? { ...s.price, [field]: value } : null,
        }),
        false,
        "setPriceValue",
      ),

      reset: () => set(form, false, "reset"),
    })
  ),
);
