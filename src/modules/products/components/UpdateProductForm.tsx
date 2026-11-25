import { useState } from "react";
import { Button } from "@shadcn/components/ui/button";
import { DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import { Input } from "@shadcn/components/ui/input";
import { Label } from "@shadcn/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@shadcn/components/ui/select";
import { useGetUnitMeasures } from "@/modules/unit-measures/hooks/useGetUnitMeasures";
import { useAddProductPrice } from "../hooks/useAddProductPrice";
import { useUpdateProduct } from "../hooks/useUpdateProduct";
import { useUpdateProductPrice } from "../hooks/useUpdateProductPrice";
import type { ProductPriceResponse, ProductResponse } from "../types/productsResponse";

interface Props {
  product?: ProductResponse;
  onClose: () => void;
}

interface ProductFormState {
  name: string;
  isActive: string;
}

interface PriceFormState {
  unitMeasureId: string;
  valueA: string;
  valueB: string;
  valueC: string;
  valueD: string;
}

const emptyPrice: PriceFormState = { unitMeasureId: "", valueA: "", valueB: "", valueC: "", valueD: "" };

const toNum = (v: string) => (v.trim() === "" ? null : Number(v));
const fromNum = (v: number | null) => (v === null ? "" : String(v));
const priceToForm = (p: ProductPriceResponse): PriceFormState => ({
  unitMeasureId: p.unitMeasure?.id ?? "",
  valueA: fromNum(p.valueA),
  valueB: fromNum(p.valueB),
  valueC: fromNum(p.valueC),
  valueD: fromNum(p.valueD),
});
const hasAnyValue = (p: PriceFormState) => [p.valueA, p.valueB, p.valueC, p.valueD].some((v) => v.trim() !== "");

export const UpdateProductForm = ({ product, onClose }: Props) => {
  const updateProduct = useUpdateProduct();
  const addPrice = useAddProductPrice();
  const updatePrice = useUpdateProductPrice();
  const { data: unitMeasures } = useGetUnitMeasures();

  const [productForm, setProductForm] = useState<ProductFormState>(() =>
    product ? { name: product.name, isActive: String(product.isActive) } : { name: "", isActive: "true" },
  );
  const [newPrice, setNewPrice] = useState<PriceFormState>(emptyPrice);
  const [editing, setEditing] = useState<Record<string, PriceFormState>>({});

  if (!product) {
    return <p className="text-sm font-base">Material no encontrado.</p>;
  }

  const saveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    updateProduct.mutate({
      id: product.id,
      payload: { name: productForm.name.trim(), isActive: productForm.isActive === "true" },
    });
  };

  const saveNewPrice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPrice.unitMeasureId || !hasAnyValue(newPrice)) return;
    addPrice.mutate(
      {
        productId: product.id,
        payload: {
          unitMeasureId: newPrice.unitMeasureId,
          valueA: toNum(newPrice.valueA),
          valueB: toNum(newPrice.valueB),
          valueC: toNum(newPrice.valueC),
          valueD: toNum(newPrice.valueD),
        },
      },
      { onSuccess: () => setNewPrice(emptyPrice) },
    );
  };

  const savePrice = (priceId: string) => {
    const p = editing[priceId];
    if (!p || !p.unitMeasureId || !hasAnyValue(p)) return;
    updatePrice.mutate({
      priceId,
      payload: {
        unitMeasureId: p.unitMeasureId,
        valueA: toNum(p.valueA),
        valueB: toNum(p.valueB),
        valueC: toNum(p.valueC),
        valueD: toNum(p.valueD),
      },
    });
  };

  const unitOptions = (unitMeasures ?? []).filter((u) => u.isActive);
  const unitItems = unitOptions.map((u) => ({ value: u.id, label: u.abbreviation ?? u.name }));
  const statusItems = [
    { value: "true", label: "Activo" },
    { value: "false", label: "Inactivo" },
  ];

  return (
    <>
      <DialogHeader>
        <DialogTitle>Editar material</DialogTitle>
        <DialogDescription>Edita datos del material y gestiona sus precios.</DialogDescription>
      </DialogHeader>
      <div className="grid gap-6 max-h-[70vh] overflow-y-auto pr-1">
        <form onSubmit={saveProduct} className="grid gap-3">
          <p className="font-heading">Datos</p>
          <div className="grid gap-2">
            <Label htmlFor="edit-product-name">Nombre</Label>
            <Input id="edit-product-name" value={productForm.name} onChange={(e) => setProductForm((s) => ({ ...s, name: e.target.value }))} required />
          </div>
          <div className="grid gap-2">
            <Label>Estado</Label>
            <Select items={statusItems} value={productForm.isActive} onValueChange={(v) => v && setProductForm((s) => ({ ...s, isActive: v }))}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="true">Activo</SelectItem>
                <SelectItem value="false">Inactivo</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Button type="submit" disabled={updateProduct.isPending || !productForm.name.trim()}>
              {updateProduct.isPending ? "Guardando..." : "Guardar datos"}
            </Button>
          </div>
        </form>

        <div className="grid gap-3">
          <p className="font-heading">Precios existentes</p>
          {product.prices.length === 0 && <p className="text-sm">Sin precios. Agrega uno abajo.</p>}
          {product.prices.map((price) => {
            const form = editing[price.id] ?? priceToForm(price);
            return (
              <div key={price.id} className="rounded-base border-2 border-border p-3 grid gap-2">
                <Label>Unidad</Label>
                <Select items={unitItems} value={form.unitMeasureId} onValueChange={(v) => v && setEditing((s) => ({ ...s, [price.id]: { ...(s[price.id] ?? priceToForm(price)), unitMeasureId: v } }))}>
                  <SelectTrigger className="w-full"><SelectValue placeholder="Unidad" /></SelectTrigger>
                  <SelectContent>
                    {unitOptions.map((u) => <SelectItem key={u.id} value={u.id}>{u.abbreviation ?? u.name}</SelectItem>)}
                  </SelectContent>
                </Select>
                <div className="grid grid-cols-4 gap-2">
                  {(["valueA", "valueB", "valueC", "valueD"] as const).map((k, i) => (
                    <div key={k} className="grid gap-1">
                      <Label htmlFor={`${price.id}-${k}`}>{["A", "B", "C", "D"][i]}</Label>
                      <Input id={`${price.id}-${k}`} type="number" step="0.01" value={form[k]} onChange={(e) => setEditing((s) => ({ ...s, [price.id]: { ...(s[price.id] ?? priceToForm(price)), [k]: e.target.value } }))} />
                    </div>
                  ))}
                </div>
                <div>
                  <Button type="button" size="sm" onClick={() => savePrice(price.id)} disabled={updatePrice.isPending || !form.unitMeasureId || !hasAnyValue(form)}>
                    {updatePrice.isPending ? "Guardando..." : "Guardar precio"}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        <form onSubmit={saveNewPrice} className="grid gap-3 rounded-base border-2 border-border p-3">
          <p className="font-heading">Agregar precio</p>
          <div className="grid gap-2">
            <Label>Unidad</Label>
            <Select items={unitItems} value={newPrice.unitMeasureId} onValueChange={(v) => v && setNewPrice((s) => ({ ...s, unitMeasureId: v }))}>
              <SelectTrigger className="w-full"><SelectValue placeholder="Selecciona unidad" /></SelectTrigger>
              <SelectContent>
                {unitOptions.map((u) => <SelectItem key={u.id} value={u.id}>{u.abbreviation ?? u.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {(["valueA", "valueB", "valueC", "valueD"] as const).map((k, i) => (
              <div key={k} className="grid gap-1">
                <Label htmlFor={`new-${k}`}>{["A", "B", "C", "D"][i]}</Label>
                <Input id={`new-${k}`} type="number" step="0.01" value={newPrice[k]} onChange={(e) => setNewPrice((s) => ({ ...s, [k]: e.target.value }))} />
              </div>
            ))}
          </div>
          <div>
            <Button type="submit" disabled={addPrice.isPending || !newPrice.unitMeasureId || !hasAnyValue(newPrice)}>
              {addPrice.isPending ? "Agregando..." : "Agregar precio"}
            </Button>
          </div>
        </form>
      </div>
      <DialogFooter>
        <Button type="button" variant="neutral" onClick={onClose}>Cerrar</Button>
      </DialogFooter>
    </>
  );
};
