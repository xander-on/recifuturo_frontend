import { DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import { Input } from "@shadcn/components/ui/input";
import { Label } from "@shadcn/components/ui/label";
import type { ProductResponse } from "../types/productsResponse";

interface Props {
  product?: ProductResponse;
}

export const ViewProductForm = ({ product }: Props) => {
  if (!product) {
    return <p className="text-sm font-base">Material no encontrado.</p>;
  }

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
          {product.prices.length === 0 ? (
            <p className="text-sm">Sin precios</p>
          ) : (
            product.prices.map((price) => {
              const unitLabel = price.unitMeasure?.abbreviation ?? price.unitMeasure?.name ?? "Sin unidad";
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
            })
          )}
        </div>
      </div>
    </>
  );
};
