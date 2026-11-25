import { create } from "zustand";
import { devtools } from "zustand/middleware";

export interface CreateProductPriceForm {
  key: string;
  unitMeasureId: string;
  valueA: string;
  valueB: string;
  valueC: string;
  valueD: string;
}

interface CreateProductFormState {
  name: string;
  prices: CreateProductPriceForm[];
  setName: (name: string) => void;
  addPrice: () => void;
  removePrice: (key: string) => void;
  updatePrice: (key: string, patch: Partial<CreateProductPriceForm>) => void;
  reset: () => void;
}

const newPriceRow = (): CreateProductPriceForm => ({
  key: crypto.randomUUID(),
  unitMeasureId: "",
  valueA: "",
  valueB: "",
  valueC: "",
  valueD: "",
});

const initialState = () => ({
  name: "",
  prices: [newPriceRow()],
});

export const useCreateProductFormStore = create<CreateProductFormState>()(
  devtools(
    (set) => ({
      ...initialState(),
      setName: (name) => set({ name }, false, "createProduct/setName"),
      addPrice: () => set((state) => ({ prices: [...state.prices, newPriceRow()] }), false, "createProduct/addPrice"),
      removePrice: (key) =>
        set(
          (state) =>
            state.prices.length === 1 ? state : { prices: state.prices.filter((p) => p.key !== key) },
          false,
          "createProduct/removePrice",
        ),
      updatePrice: (key, patch) =>
        set(
          (state) => ({
            prices: state.prices.map((p) => (p.key === key ? { ...p, ...patch } : p)),
          }),
          false,
          "createProduct/updatePrice",
        ),
      reset: () => set(initialState(), false, "createProduct/reset"),
    }),
    { name: "CreateProductFormStore" },
  ),
);
