import { create } from "zustand";
import { devtools } from "zustand/middleware";


interface Price {
  existingPriceId?: string;
  enabled: boolean;
  locked: boolean;
  valueA: string;
  valueB: string;
  valueC: string;
  valueD: string;
}

interface UpdateProductForm {
  productId : string | null;
  name      : string;
  isActive  : boolean;
  prices    : Price[];
}


interface UpdateProductStore extends UpdateProductForm{
  setName         : (name: string) => void;
  setIsActive     : (isActive: boolean) => void;
  // setUnitEnabled  : (unitId: string, enabled: boolean) => void;
  // updateUnitPrice : (unitId: string, patch: Partial<Omit<Price, "enabled" | "locked" | "existingPriceId">>) => void;
  reset           : () => void;
}


const form:UpdateProductForm = {
  productId: null,
  name : '',
  prices: [],
  isActive: false
}


export const useUpdateProductStore = create<UpdateProductStore>()(
  devtools(
    (set) => ({
      ...form,
      setName     :(name) => set({name}, false, "setName"),
      setIsActive :(isActive) => set({isActive}, false, 'setIsActive'),
      reset       :() => set(form, false, "resetForm")
    })
  )
)





