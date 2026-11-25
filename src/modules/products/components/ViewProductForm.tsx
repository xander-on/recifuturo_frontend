import { DialogDescription, DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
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
        <DialogDescription>Información del material.</DialogDescription>
      </DialogHeader>
      <div className="grid gap-3 text-sm">
        <div>
          <p className="font-heading">Nombre</p>
          <p>{product.name}</p>
        </div>
        <div>
          <p className="font-heading">Estado</p>
          <p>{product.isActive ? "Activo" : "Inactivo"}</p>
        </div>
        <div>
          <p className="font-heading">Precios</p>
          {product.prices.length === 0 ? (
            <p>Sin precios</p>
          ) : (
            <div className="grid gap-2">
              {product.prices.map((price) => (
                <div key={price.id} className="rounded-base border-2 border-border p-2">
                  <p className="font-base">
                    {price.unitMeasure?.abbreviation ?? price.unitMeasure?.name ?? "Sin unidad"}
                  </p>
                  <p>A: {price.valueA ?? "-"} | B: {price.valueB ?? "-"} | C: {price.valueC ?? "-"} | D: {price.valueD ?? "-"}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};
