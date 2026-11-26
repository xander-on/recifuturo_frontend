import { DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import { Input } from "@shadcn/components/ui/input";
import { Label } from "@shadcn/components/ui/label";
import { useProducts } from "../hooks/useProducts";
import type { ProductPriceResponse } from "../types/product.response";
import { useSearchParams } from "react-router";

export const ViewProductForm = () => {
  
  const [searchParams, setSearchParams] = useSearchParams();
  const productId = searchParams.get('view');

  const { searchProductQuery } = useProducts({id:productId ?? ""});
  const product = searchProductQuery.data

  if(!product)
    return <div>No hay producto</div>

  return (
    <>
      <DialogHeader>
        <DialogTitle>Ver material</DialogTitle>
      </DialogHeader>
      <div className="grid gap-4">
        <div className="grid gap-1 text-sm">
          <p><span className="font-heading">Nombre:</span> {product.name}</p>
          <p><span className="font-heading">Estado:</span> {product.isActive ? "Activo" : "Inactivo"}</p>
        </div>
        <div className="grid gap-3">
          <p className="font-heading text-sm">Precios</p>
          {
            product.prices.length === 0 
              ? <p className="text-sm">Sin precios</p>
              : product.prices.map((price) => 
                <PriceForUnit 
                  key={price.id} 
                  price={price}
                />)
          }
        </div>
      </div>
    </>
  );
};




export const PriceForUnit = ({price}:{price:ProductPriceResponse}) => {
  const unitLabel = price.unitMeasure?.abbreviation 
    ?? price.unitMeasure?.name 
    ?? "Sin unidad";

  return (
    <div key={price.id} className="grid gap-3 rounded-base border-2 border-border p-3">
      <p className="text-sm font-heading">{unitLabel}</p>
      <div className="grid grid-cols-4 gap-2">
        {(["valueA", "valueB", "valueC", "valueD"] as const).map((k, i) => (
          <div key={k} className="grid gap-1">
            <Label htmlFor={`view-${price.id}-${k}`}>{["A", "B", "C", "D"][i]}</Label>
            <Input
              id={`view-${price.id}-${k}`}
              value={price[k] ?? ""}
              placeholder="-"
              readOnly
            />
          </div>
        ))}
      </div>
    </div>
  );
}

