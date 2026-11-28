import { useUnitMeasures } from "@/modules/unit-measures/hooks/useUnitMeasures";
import { useCreateProductFormStore } from "../stores/useCreateProductFormStore";
import { useProducts } from "./use-products";
import { useSearchParams } from "react-router";
import { toast } from "@/libraries/shadcn/components/ui";
import { isAxiosError } from "axios";
import type { CreateProductPricesRequest, CreateProductRequest } from "../actions/create-product.action";
import type { FormEvent } from "react";


export const useCreateProduct = () => {

  //data
  const { getUnitQuery } = useUnitMeasures();
  const unitMeasures = getUnitQuery.data ?? [];
  
  const unitMeasureOptions = unitMeasures
    .filter((u) => u.isActive)
    .map((u) => ({ value: u.id, label: u.abbreviation ?? u.name }));


  //modificate form
  const name    = useCreateProductFormStore(s => s.name);
  const unit    = useCreateProductFormStore(s => s.unit);
  const prices  = useCreateProductFormStore(s => s.prices);
  
  const setName  = useCreateProductFormStore(s => s.setName);
  const setUnit  = useCreateProductFormStore(s => s.setUnit);
  const setPrice = useCreateProductFormStore(s => s.setPrice);
  const reset    = useCreateProductFormStore(s => s.reset)


  //preparar data del form
  const onSetPrice = (
    field:"priceLow" | "priceNormal" | "priceHigh", 
    value:string
  ) => {
    if (value.startsWith("-") || Number(value) < 0) return;
    setPrice(field, value);
  }

  // submit
  const { createProductMutation } = useProducts();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!prices) return;

    const normal = toOptionalNumber(prices.priceNormal);
    const low    = toOptionalNumber(prices.priceLow);
    const high   = toOptionalNumber(prices.priceHigh);

    if (normal === null || normal <= 0) return;

    const newPrices:CreateProductPricesRequest = {
      unitMeasureId: unit,
      priceNormal  : normal,
    };

    if(low != null && low > 0)
      newPrices.priceLow = low;

    if(high != null && high > 0)
      newPrices.priceHigh = high;

    const payload: CreateProductRequest = {
      name   : name.trim(),
      prices : newPrices,
    }

    createProductMutation.mutate(payload,{
      onSuccess: () => {
        toast.add({ title: "Material creado", type: "success" });
        onClose();
      },
      onError: (error) => {
        const details = isAxiosError<{ details?: string[] }>(error) &&
        Array.isArray(error.response?.data?.details)
          ? error.response.data.details.join(", ")
          : undefined;
          
        toast.add({ 
          title: "Error al crear material",
          description: details ?? "Ocurrió un error inesperado.",
          type: "error",
        });
      },

    });
  };



  //close modal and clear
  const [searchParams, setSearchParams] = useSearchParams();

  const onClose = () => {
    const params = new URLSearchParams(searchParams);
    params.delete("create");
    setSearchParams(params);
  };


  const hasName = name.trim().length > 0;

  const normalPrice = prices
    ? toOptionalNumber(prices.priceNormal)
    : null;

  const hasNormalPrice = normalPrice !== null && normalPrice > 0;

  const canSubmit = 
    hasName 
    && hasNormalPrice 
    && !createProductMutation.isPending;

  return {
    unitMeasureOptions,
  
    name,
    unit,
    price: prices,
    
    setName, 
    setUnit,
    setPrice,

    reset,

    canSubmit,
    onSetPrice,
    onSubmit,
    createProductMutation
  }
}



const toOptionalNumber = (value: string): number | null => {
    const v = value.trim();
    if (v === "") return null;
    const n = Number(v);
    return Number.isNaN(n) 
      ? null 
      : n;
  };