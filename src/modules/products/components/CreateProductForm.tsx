import { useEffect } from "react";
import { Button } from "@shadcn/components/ui/button";
import { DialogClose, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import { Input } from "@shadcn/components/ui/input";
import { Label } from "@shadcn/components/ui/label";
import { Switch } from "@shadcn/components/ui/switch";
import { useGetUnitMeasures } from "@/modules/unit-measures/hooks/useUnitMeasures";
import { useCreateProduct } from "../hooks/useCreateProduct";
import {
  emptyCreateProductUnitPrice,
  useCreateProductFormStore,
  type CreateProductUnitPriceForm,
} from "../stores/useCreateProductFormStore";

interface Props {
  onClose: () => void;
}

const toNum = (v: string) => (v.trim() === "" ? null : Number(v));
const hasAnyValue = (p: CreateProductUnitPriceForm) => [p.valueA, p.valueB, p.valueC, p.valueD].some((v) => v.trim() !== "");

export const CreateProductForm = ({ onClose }: Props) => {
  const createProduct = useCreateProduct();
  const { data: unitMeasures } = useGetUnitMeasures();

  const name            = useCreateProductFormStore((s) => s.name);
  const pricesByUnit    = useCreateProductFormStore((s) => s.pricesByUnit);
  const setName         = useCreateProductFormStore((s) => s.setName);
  const setUnitEnabled  = useCreateProductFormStore((s) => s.setUnitEnabled);
  const updateUnitPrice = useCreateProductFormStore((s) => s.updateUnitPrice);
  const reset           = useCreateProductFormStore((s) => s.reset);

  useEffect(() => reset, [reset]);

  const unitOptions = (unitMeasures ?? []).filter((u) => u.isActive);
  const enabledPrices = unitOptions
    .map((u) => ({ unit: u, price: pricesByUnit[u.id] ?? emptyCreateProductUnitPrice() }))
    .filter(({ price }) => price.enabled);

  const canSubmit =
    !!name.trim() &&
    enabledPrices.length > 0 &&
    enabledPrices.every(({ price }) => hasAnyValue(price)) &&
    !createProduct.isPending;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    createProduct.mutate(
      {
        name: name.trim(),
        prices: enabledPrices.map(({ unit, price }) => ({
          unitMeasureId: unit.id,
          valueA: toNum(price.valueA),
          valueB: toNum(price.valueB),
          valueC: toNum(price.valueC),
          valueD: toNum(price.valueD),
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
        <DialogDescription>Activa las unidades y registra al menos un precio.</DialogDescription>
      </DialogHeader>
      <form onSubmit={onSubmit} className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="create-product-name">Nombre</Label>
          <Input id="create-product-name" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>

        <div className="grid gap-3">
          <p className="font-heading text-sm">Precios por unidad</p>
          {unitOptions.length === 0 && <p className="text-sm">No hay unidades activas.</p>}
          {unitOptions.map((unit) => {
            const price = pricesByUnit[unit.id] ?? emptyCreateProductUnitPrice();
            const label = unit.abbreviation ?? unit.name;
            return (
              <div key={unit.id} className="grid gap-3 rounded-base border-2 border-border p-3">
                <div className="flex items-center justify-between gap-3">
                  <Label htmlFor={`unit-${unit.id}`} className="cursor-pointer">{label}</Label>
                  <Switch
                    id={`unit-${unit.id}`}
                    checked={price.enabled}
                    onCheckedChange={(checked) => setUnitEnabled(unit.id, checked)}
                  />
                </div>
                {price.enabled && (
                  <div className="grid grid-cols-4 gap-2">
                    {(["valueA", "valueB", "valueC", "valueD"] as const).map((k, i) => (
                      <div key={k} className="grid gap-1">
                        <Label htmlFor={`create-${unit.id}-${k}`}>{["A", "B", "C", "D"][i]}</Label>
                        <Input
                          id={`create-${unit.id}-${k}`}
                          type="number"
                          step="0.01"
                          value={price[k]}
                          onChange={(e) => updateUnitPrice(unit.id, { [k]: e.target.value })}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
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
