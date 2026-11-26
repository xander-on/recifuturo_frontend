import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface PriceForm {
  unitId: string;
  valueA: string;
  valueB: string;
  valueC: string;
  valueD: string;
}

interface CreateProductForm {
  name: string;
  prices: PriceForm[];
}

type PriceValueField = "valueA" | "valueB" | "valueC" | "valueD";


interface CreateProductStore extends CreateProductForm{
  setName          : (name: string) => void;
  setUnitActives   : (unitId:string, active:boolean) => void;
  setPriceValue    : (unitId:string, field:PriceValueField, value:string) => void;
  reset            : () => void;
}

const form:CreateProductForm = {
  name: '',
  prices: [],
}

const emptyPrice = (unitId: string): PriceForm => ({
  unitId, 
  valueA: "", 
  valueB: "", 
  valueC: "", 
  valueD: "",
});


export const useCreateProductFormStore = create<CreateProductStore>()(
  devtools(
    (set) => ({
      ...form,
      setName: (name) => set({ name }, false, "setName"),
      
      setUnitActives: (unitId: string, active: boolean) =>
        set(
          (s) => ({
              prices: active 
                ? [...s.prices, emptyPrice(unitId)]
                : s.prices.filter((p) => p.unitId !== unitId) ?? [],
            })
          ,
          false,
          "setUnitActives",
        ),


      setPriceValue: (unitId, field, value) => set(
        (s) => ({
          prices: s.prices.map((p) =>
            p.unitId === unitId 
              ? { ...p, [field]: value } 
              : p,
          ),
        }),
        false,
        "setPriceValue",
      ),

      reset: () => set(form, false, "reset"),
    })
  ),
);




