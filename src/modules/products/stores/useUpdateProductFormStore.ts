import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { ProductResponse } from "../types/product.response";


export interface Price {
  existingPriceId?: string;
  enabled: boolean;
  locked: boolean;
  valueA: string;
  valueB: string;
  valueC: string;
  valueD: string;
}

interface UpdateMaterialForm {
  productId : string | null;
  name      : string;
  isActive  : boolean;
  prices    : Price[];
}

const form:UpdateMaterialForm = {
  productId: null,
  name : '',
  prices: [],
  isActive: false
}


interface UpdateMaterialStore extends UpdateMaterialForm{
  setName         : (name: string) => void;
  setIsActive     : (isActive: boolean) => void;
  // setUnitEnabled  : (unitId: string, enabled: boolean) => void;
  // updateUnitPrice : (unitId: string, patch: Partial<Omit<Price, "enabled" | "locked" | "existingPriceId">>) => void;
  reset           : () => void;
}


export const useUpdateMaterialStore = create<UpdateMaterialStore>()(
  devtools(
    (set) => ({
      ...form,
      setName     :(name) => set({name}, false, "setName"),
      setIsActive :(isActive) => set({isActive}, false, 'setIsActive'),
      reset       :() => set(form, false, "resetForm")
    })
  )
)





