import { useUnitMeasures } from "@/modules/unit-measures/hooks/useUnitMeasures";
import { useCreateProductFormStore } from "../stores/useCreateProductFormStore";
import { useProducts } from "./use-products";
import { useSearchParams } from "react-router";
import { toast } from "@/libraries/shadcn/components/ui";
import { isAxiosError } from "axios";
import type { CreateProductPriceRequest, CreateProductRequest } from "../actions/create-product.action";


export const useCreateProduct = () => {

  //data
  const priceFields = [
    { field: "priceNormal", label: "Normal" },
    { field: "priceLow",    label: "Bajo" },
    { field: "priceHigh",   label: "Alto" },
  ] as const;

  const { getUnitQuery } = useUnitMeasures();
  const unitMeasures = getUnitQuery.data ?? [];
  const unitMeasureOptions = unitMeasures
    .filter((u) => u.isActive)
    .map((u) => ({ value: u.id, label: u.abbreviation ?? u.name }));


  //modificate form
  const name    = useCreateProductFormStore(s => s.name);
  const unit    = useCreateProductFormStore(s => s.unit);
  const price   = useCreateProductFormStore(s => s.price);
  
  const setName  = useCreateProductFormStore(s => s.setName);
  const setUnit  = useCreateProductFormStore(s => s.setUnit);
  const setPrice = useCreateProductFormStore(s => s.setPrice);
  const reset    = useCreateProductFormStore(s => s.reset)


  //preparar data del form

  const onSetPrice = (field:"priceLow" | "priceNormal" | "priceHigh", value:string) => {
    if (value.startsWith("-") || Number(value) < 0) return;
    setPrice(field, value);
  }


  // submit
  const { createProductMutation } = useProducts();


  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!price) return;

    const normal = toOptionalNumber(price.priceNormal);
    if (normal === undefined || normal <= 0) return;

    const newPrice:CreateProductPriceRequest = {
      unitMeasureId: price.unitId,
      priceNormal  : normal,
    };

    const low  = toOptionalNumber(price.priceLow);
    const high = toOptionalNumber(price.priceHigh);

    if (low  !== undefined) newPrice.priceLow  = low  > 0 ? low  : null;
    if (high !== undefined) newPrice.priceHigh = high > 0 ? high : null;

    const payload: CreateProductRequest = {
      name: name.trim(),
      price:newPrice,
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



  const toOptionalNumber = (value: string): number | undefined => {
    const v = value.trim();
    if (v === "") return undefined;
    const n = Number(v);
    return Number.isNaN(n) 
      ? undefined 
      : n;
  };

  const hasName = name.trim().length > 0;

  const normalPrice = price
    ? toOptionalNumber(price.priceNormal)
    : undefined;

  const hasNormalPrice = normalPrice !== undefined && normalPrice > 0;
  
  const canSubmit = hasName && hasNormalPrice && !createProductMutation.isPending;
  


  return {
    priceFields,
    unitMeasureOptions,

    
    name,
    unit,
    price,
    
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