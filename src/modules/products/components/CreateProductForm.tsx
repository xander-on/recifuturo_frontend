import { useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@shadcn/components/ui/button";
import { DialogClose, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import { Input } from "@shadcn/components/ui/input";
import { Label } from "@shadcn/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@shadcn/components/ui/select";
import { useGetUnitMeasures } from "@/modules/unit-measures/hooks/useGetUnitMeasures";
import { useCreateProduct } from "../hooks/useCreateProduct";
import { useCreateProductFormStore, type CreateProductPriceForm } from "../stores/useCreateProductFormStore";

interface Props {
  onClose: () => void;
}

const toNum = (v: string) => (v.trim() === "" ? null : Number(v));
const hasAnyValue = (p: CreateProductPriceForm) => [p.valueA, p.valueB, p.valueC, p.valueD].some((v) => v.trim() !== "");

export const CreateProductForm = ({ onClose }: Props) => {
  const createProduct = useCreateProduct();
  const { data: unitMeasures } = useGetUnitMeasures();

  const name = useCreateProductFormStore((s) => s.name);
  const prices = useCreateProductFormStore((s) => s.prices);
  const setName = useCreateProductFormStore((s) => s.setName);
  const addPrice = useCreateProductFormStore((s) => s.addPrice);
  const removePrice = useCreateProductFormStore((s) => s.removePrice);
  const updatePrice = useCreateProductFormStore((s) => s.updatePrice);
  const reset = useCreateProductFormStore((s) => s.reset);

  useEffect(() => reset, [reset]);

  const unitOptions = (unitMeasures ?? []).filter((u) => u.isActive);
  const unitItems = unitOptions.map((u) => ({ value: u.id, label: u.abbreviation ?? u.name }));
  const canSubmit =
    !!name.trim() &&
    prices.length > 0 &&
    prices.every((p) => !!p.unitMeasureId && hasAnyValue(p)) &&
    !createProduct.isPending;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    createProduct.mutate(
      {
        name: name.trim(),
        prices: prices.map((p) => ({
          unitMeasureId: p.unitMeasureId,
          valueA: toNum(p.valueA),
          valueB: toNum(p.valueB),
          valueC: toNum(p.valueC),
          valueD: toNum(p.valueD),
        })),
      },
      {
        onSuccess: () => {
          reset();
          onClose();
        },
      },
    );
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>Crear material</DialogTitle>
        <DialogDescription>Registra el material con al menos un precio.</DialogDescription>
      </DialogHeader>
      <form onSubmit={onSubmit} className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="create-product-name">Nombre</Label>
          <Input id="create-product-name" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="grid gap-3">
          <p className="font-heading text-sm">Precios</p>
          {prices.map((price, index) => (
            <div key={price.key} className="grid gap-3 rounded-base border-2 border-border p-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-heading">Precio {index + 1}</p>
                {prices.length > 1 && (
                  <Button type="button" variant="destructive" size="icon-sm" onClick={() => removePrice(price.key)} aria-label={`Eliminar precio ${index + 1}`}>
                    <Trash2 />
                  </Button>
                )}
              </div>
              <div className="grid gap-2">
                <Label>Unidad</Label>
                <Select items={unitItems} value={price.unitMeasureId} onValueChange={(v) => v && updatePrice(price.key, { unitMeasureId: v })}>
                  <SelectTrigger className="w-full"><SelectValue placeholder="Selecciona unidad" /></SelectTrigger>
                  <SelectContent>
                    {unitOptions.map((u) => (
                      <SelectItem key={u.id} value={u.id}>{u.abbreviation ?? u.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {(["valueA", "valueB", "valueC", "valueD"] as const).map((k, i) => (
                  <div key={k} className="grid gap-1">
                    <Label htmlFor={`create-${price.key}-${k}`}>{["A", "B", "C", "D"][i]}</Label>
                    <Input
                      id={`create-${price.key}-${k}`}
                      type="number"
                      step="0.01"
                      value={price[k]}
                      onChange={(e) => updatePrice(price.key, { [k]: e.target.value })}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
          <Button type="button" variant="neutral" className="w-full" onClick={addPrice}>
            <Plus /> Agregar precio
          </Button>
        </div>
        <DialogFooter>
          <DialogClose render={<Button type="button" variant="neutral" />}>Cancelar</DialogClose>
          <Button type="submit" disabled={!canSubmit}>
            {createProduct.isPending ? "Creando..." : "Crear"}
          </Button>
        </DialogFooter>
      </form>
    </>
  );
};
