import { create } from "zustand";
import { devtools } from "zustand/middleware";

export interface CreateProductUnitPriceForm {
  enabled: boolean;
  valueA: string;
  valueB: string;
  valueC: string;
  valueD: string;
}

interface CreateProductFormState {
  name: string;
  pricesByUnit: Record<string, CreateProductUnitPriceForm>;
  setName: (name: string) => void;
  setUnitEnabled: (unitMeasureId: string, enabled: boolean) => void;
  updateUnitPrice: (unitMeasureId: string, patch: Partial<Omit<CreateProductUnitPriceForm, "enabled">>) => void;
  reset: () => void;
}

const emptyUnitPrice = (): CreateProductUnitPriceForm => ({
  enabled: false,
  valueA: "",
  valueB: "",
  valueC: "",
  valueD: "",
});

const initialState = () => ({
  name: "",
  pricesByUnit: {} as Record<string, CreateProductUnitPriceForm>,
});

export const useCreateProductFormStore = create<CreateProductFormState>()(
  devtools(
    (set) => ({
      ...initialState(),
      setName: (name) => set({ name }, false, "createProduct/setName"),
      setUnitEnabled: (unitMeasureId, enabled) =>
        set(
          (state) => ({
            pricesByUnit: {
              ...state.pricesByUnit,
              [unitMeasureId]: enabled
                ? { ...(state.pricesByUnit[unitMeasureId] ?? emptyUnitPrice()), enabled: true }
                : emptyUnitPrice(),
            },
          }),
          false,
          "createProduct/setUnitEnabled",
        ),
      updateUnitPrice: (unitMeasureId, patch) =>
        set(
          (state) => ({
            pricesByUnit: {
              ...state.pricesByUnit,
              [unitMeasureId]: {
                ...(state.pricesByUnit[unitMeasureId] ?? { ...emptyUnitPrice(), enabled: true }),
                ...patch,
              },
            },
          }),
          false,
          "createProduct/updateUnitPrice",
        ),
      reset: () => set(initialState(), false, "createProduct/reset"),
    }),
    { name: "CreateProductFormStore" },
  ),
);

export const emptyCreateProductUnitPrice = emptyUnitPrice;
