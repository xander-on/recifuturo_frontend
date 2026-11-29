import { DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import { Input } from "@shadcn/components/ui/input";
import { Label } from "@shadcn/components/ui/label";
import { useProducts } from "../hooks/use-products";
import type { ProductPriceResponse } from "../types/product.response";
import { useSearchParams } from "react-router";

const PRICE_FIELDS = [
  { field: "priceLow",    label: "Bajo" },
  { field: "priceNormal", label: "Normal" },
  { field: "priceHigh",   label: "Alto" },
] as const;

export const ViewProductForm = () => {
  
  const [searchParams] = useSearchParams();
  const productId = searchParams.get('view');

  const { searchProductQuery } = useProducts({id:productId ?? ""});
  const product = searchProductQuery.data;

  if(!product)
    return <div>No hay producto</div>

  const unitLabel = product.price?.unitMeasure?.abbreviation 
    ?? product.price?.unitMeasure?.name 
    ?? "Sin unidad";

  return (
    <>
      <DialogHeader>
        <DialogTitle>Ver material</DialogTitle>
      </DialogHeader>
      <div className="grid gap-4">
        <div className="grid gap-1 text-sm">
          <p><span className="font-heading">Nombre:</span> {product.name}</p>
          <p><span className="font-heading">Estado:</span> {product.isActive ? "Activo" : "Inactivo"}</p>
          <p><span className="font-heading">Unidad:</span> {unitLabel}</p>
        </div>
        <div className="grid gap-3">
          <p className="font-heading text-sm">Precios</p>
          {
            product.price
              ? <PriceForUnit price={product.price} />
              : <p className="text-sm">Sin precios</p>
          }
        </div>
      </div>
    </>
  );
};




export const PriceForUnit = ({price}:{price:ProductPriceResponse}) => {
  return (
    <div key={price.id} className="grid gap-3 rounded-base">
      <div className="grid grid-cols-3 gap-2">
        {PRICE_FIELDS.map(({ field, label }) => (
          <div key={field} className="grid gap-1">
            <Label htmlFor={`view-${price.id}-${field}`}>{label}</Label>
            <Input
              id={`view-${price.id}-${field}`}
              value={price[field] ?? ""}
              placeholder="-"
              readOnly
            />
          </div>
        ))}
      </div>
    </div>
  );
}

