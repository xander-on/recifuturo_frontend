import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface PriceForm {
  unitId: string;
  enabled: boolean;
  valueA: string;
  valueB: string;
  valueC: string;
  valueD: string;
}

interface CreateProductForm {
  name: string;
  prices: PriceForm[];
  unitActives: string[]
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
  unitActives: []
}

const emptyPrice = (unitId: string): PriceForm => ({
  unitId, 
  enabled: false, 
  valueA: "", 
  valueB: "", 
  valueC: "", 
  valueD: "",
});



export const useCreateProductFormStore = create<CreateProductStore>()(
  devtools(
    (set) => ({
      ...form,
      setName: (name) => set({ name }, false, "createProduct/setName"),
      
      setUnitActives: (unitId: string, active: boolean) =>
        set(
          (s) => {
            const isActive = s.unitActives.includes(unitId);

            if (active && !isActive) {
              return {
                unitActives: [...s.unitActives, unitId],
                prices: [...s.prices, emptyPrice(unitId)],
              };
            }

            if (!active && isActive) {
              return {
                unitActives: s.unitActives.filter((id) => id !== unitId),
                prices: s.prices.filter((p) => p.unitId !== unitId),
              };
            }

            return s;
          },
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
        "createProduct/setPriceValue",
      ),

      reset: () => set(form, false, "createProduct/reset"),
    })
  ),
);




