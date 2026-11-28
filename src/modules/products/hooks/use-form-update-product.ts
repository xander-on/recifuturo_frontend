import { useEffect } from "react";
import { useSearchParams } from "react-router";
import { isAxiosError } from "axios";
import { toast } from "@/libraries/shadcn/components/ui";
import { useUnitMeasures } from "@/modules/unit-measures/hooks/useUnitMeasures";
import type {
  UpdatePriceRequest,
  UpdateProductRequest,
} from "../actions/update-product.action";
import { useUpdateProductStore } from "../stores/useUpdateProductFormStore";
import { useProducts } from "./use-products";



const PRICE_KEYS = ["priceNormal", "priceLow", "priceHigh"] as const;


export const useFormUpdateProduct = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const productId = searchParams.get("edit");

  const { searchProductQuery, updateProductMutation } = useProducts({id: productId ?? "",});
  const product = searchProductQuery.data;

  const id       = useUpdateProductStore((s) => s.id);
  const name     = useUpdateProductStore((s) => s.name);
  const unit     = useUpdateProductStore((s) => s.unit);
  const prices   = useUpdateProductStore((s) => s.prices);
  const original = useUpdateProductStore((s) => s.original);

  const setName  = useUpdateProductStore((s) => s.setName);
  const setUnit  = useUpdateProductStore((s) => s.setUnit);
  const setPrice = useUpdateProductStore((s) => s.setPrice);
  const hydrate  = useUpdateProductStore((s) => s.hydrate);
  const reset    = useUpdateProductStore((s) => s.reset);

  useEffect(() => {
    if (product && product.id === productId) 
      hydrate(product);
  }, [product, productId]);

  const { getUnitQuery } = useUnitMeasures();
  const unitMeasures = getUnitQuery.data ?? [];

  const unitOptions = unitMeasures.map(
    (u) => ({ value: u.id, label: u.abbreviation ?? u.name })
  );



  const onSetPrice = (
    field: "priceLow" | "priceNormal" | "priceHigh",
    value: string,
  ) => {
    if (value.startsWith("-") || Number(value) < 0) return;
    setPrice(field, value);
  };



  const toOptionalNumber = (value: string): number | null => {
    const v = value.trim();
    if (v === "") return null;
    const number = Number(v);
    return Number.isNaN(number) 
      ? null 
      : number;
  };


  const buildPayload = (): UpdateProductRequest | null => {
    if (!original) return null;
    const payload: UpdateProductRequest = {};

    if (name.trim() !== original.name) 
      payload.name = name.trim();

    const pricesUpdate: UpdatePriceRequest = {};

    if (unit && unit !== original.unit) 
      pricesUpdate.unitMeasureId = unit;

    if (prices.priceNormal !== original.prices.priceNormal)
      pricesUpdate.priceNormal = toOptionalNumber(prices.priceNormal);

    if (prices.priceLow !== original.prices.priceLow)
      pricesUpdate.priceLow = toOptionalNumber(prices.priceLow);

    if (prices.priceHigh !== original.prices.priceHigh)
      pricesUpdate.priceHigh = toOptionalNumber(prices.priceHigh);

    if (Object.keys(pricesUpdate).length > 0) 
      payload.prices = pricesUpdate;

    return Object.keys(payload).length > 0 
      ? payload 
      : null;
  };



  const onClose = () => {
    const params = new URLSearchParams(searchParams);
    params.delete("edit");
    setSearchParams(params);
    reset();
  };



  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const payload = buildPayload();
    console.log(payload)
    if (!payload || !id) return;

    updateProductMutation.mutate(
      { id, payload },
      {
        onSuccess: () => {
          toast.add({ title: "Material actualizado", type: "success" });
          searchProductQuery.refetch();
          onClose();
        },
        onError: (error) => {
          const details = isAxiosError<{ details?: string[] }>(error) &&
            Array.isArray(error.response?.data?.details)
              ? error.response.data.details.join(", ")
              : undefined;

          toast.add({
            title: "Error al actualizar material",
            description: details ?? "Ocurrió un error inesperado.",
            type: "error",
          });
        },
      },
    );
  };

  const hasName = name.trim().length > 0;
  const canSubmit = hasName 
    && buildPayload() !== null 
    && !updateProductMutation.isPending;

  const isLoading = searchProductQuery.isPending;
  const notFound = !productId || (!isLoading && !product);

  return {
    unitOptions,

    id,
    name,
    unit,
    prices,

    setName,
    setUnit,
    onSetPrice,

    canSubmit,
    onSubmit,
    reset,

    isLoading,
    notFound,
    isPending: updateProductMutation.isPending,
  };
};
