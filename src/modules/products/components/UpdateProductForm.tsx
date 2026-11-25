import { useState } from "react";
import { Button } from "@shadcn/components/ui/button";
import { DialogFooter, DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import { Input } from "@shadcn/components/ui/input";
import { Label } from "@shadcn/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@shadcn/components/ui/select";
import { Switch } from "@shadcn/components/ui/switch";
import { useGetUnitMeasures } from "@/modules/unit-measures/hooks/useGetUnitMeasures";
import { useAddProductPrice } from "../hooks/useAddProductPrice";
import { useUpdateProduct } from "../hooks/useUpdateProduct";
import { useUpdateProductPrice } from "../hooks/useUpdateProductPrice";
import type { ProductResponse } from "../types/productsResponse";

interface Props {
  product?: ProductResponse;
  onClose: () => void;
}

interface ProductFormState {
  name: string;
  isActive: string;
}

interface UnitPriceFormState {
  existingPriceId?: string;
  enabled: boolean;
  locked: boolean;
  valueA: string;
  valueB: string;
  valueC: string;
  valueD: string;
}

const toNum = (v: string) => (v.trim() === "" ? null : Number(v));
const fromNum = (v: number | null) => (v === null ? "" : String(v));
const hasAnyValue = (p: UnitPriceFormState) => [p.valueA, p.valueB, p.valueC, p.valueD].some((v) => v.trim() !== "");
const emptyUnitPrice = (): UnitPriceFormState => ({
  enabled: false,
  locked: false,
  valueA: "",
  valueB: "",
  valueC: "",
  valueD: "",
});

const buildInitialPrices = (product: ProductResponse, unitOptions: { id: string }[]) => {
  const byUnit: Record<string, UnitPriceFormState> = {};
  for (const price of product.prices) {
    const unitId = price.unitMeasure?.id;
    if (!unitId) continue;
    byUnit[unitId] = {
      existingPriceId: price.id,
      enabled: true,
      locked: true,
      valueA: fromNum(price.valueA),
      valueB: fromNum(price.valueB),
      valueC: fromNum(price.valueC),
      valueD: fromNum(price.valueD),
    };
  }
  for (const unit of unitOptions) {
    if (!byUnit[unit.id]) byUnit[unit.id] = emptyUnitPrice();
  }
  return byUnit;
};

export const UpdateProductForm = ({ product, onClose }: Props) => {
  const updateProduct = useUpdateProduct();
  const addPrice = useAddProductPrice();
  const updatePrice = useUpdateProductPrice();
  const { data: unitMeasures } = useGetUnitMeasures();
  const [isSaving, setIsSaving] = useState(false);

  const unitOptions = (unitMeasures ?? []).filter((u) => u.isActive);

  const [productForm, setProductForm] = useState<ProductFormState>(() =>
    product ? { name: product.name, isActive: String(product.isActive) } : { name: "", isActive: "true" },
  );
  const [pricesByUnit, setPricesByUnit] = useState<Record<string, UnitPriceFormState>>(() =>
    product ? buildInitialPrices(product, unitOptions) : {},
  );

  if (!product) {
    return <p className="text-sm font-base">Material no encontrado.</p>;
  }

  const knownUnitIds = new Set(unitOptions.map((u) => u.id));
  const existingOnlyUnits = product.prices
    .map((p) => p.unitMeasure)
    .filter((u): u is NonNullable<typeof u> => Boolean(u?.id) && !knownUnitIds.has(u!.id))
    .map((u) => ({ id: u.id, name: u.name, abbreviation: u.abbreviation }));
  const allUnits = [...unitOptions, ...existingOnlyUnits.filter((u, i, arr) => arr.findIndex((x) => x.id === u.id) === i)];

  const getPrice = (unitId: string) => pricesByUnit[unitId] ?? emptyUnitPrice();
  const setUnitEnabled = (unitId: string, enabled: boolean) => {
    setPricesByUnit((prev) => {
      const current = prev[unitId] ?? emptyUnitPrice();
      if (current.locked) return prev;
      return { ...prev, [unitId]: enabled ? { ...current, enabled: true } : emptyUnitPrice() };
    });
  };
  const updateUnitPrice = (unitId: string, patch: Partial<Omit<UnitPriceFormState, "enabled" | "locked" | "existingPriceId">>) => {
    setPricesByUnit((prev) => ({ ...prev, [unitId]: { ...(prev[unitId] ?? { ...emptyUnitPrice(), enabled: true }), ...patch } }));
  };

  const enabledEntries = allUnits
    .map((u) => ({ unit: u, price: getPrice(u.id) }))
    .filter(({ price }) => price.enabled);

  const canSubmit =
    !!productForm.name.trim() &&
    enabledEntries.every(({ price }) => hasAnyValue(price)) &&
    !isSaving;

  const saveAll = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setIsSaving(true);
    try {
      await updateProduct.mutateAsync({
        id: product.id,
        payload: { name: productForm.name.trim(), isActive: productForm.isActive === "true" },
      });

      await Promise.all(
        enabledEntries.map(({ unit, price }) => {
          const payload = {
            unitMeasureId: unit.id,
            valueA: toNum(price.valueA),
            valueB: toNum(price.valueB),
            valueC: toNum(price.valueC),
            valueD: toNum(price.valueD),
          };
          if (price.existingPriceId) {
            return updatePrice.mutateAsync({ priceId: price.existingPriceId, payload });
          }
          return addPrice.mutateAsync({ productId: product.id, payload });
        }),
      );

      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  const statusItems = [
    { value: "true", label: "Activo" },
    { value: "false", label: "Inactivo" },
  ];

  return (
    <>
      <DialogHeader>
        <DialogTitle>Editar material</DialogTitle>
      </DialogHeader>
      <form onSubmit={saveAll} className="grid gap-4 max-h-[70vh] pr-1">
        <div className="grid gap-3">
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
        </div>

        <div className="grid gap-3">
          <p className="font-heading text-sm">Precios por unidad</p>
          {allUnits.length === 0 && <p className="text-sm">No hay unidades disponibles.</p>}
          {allUnits.map((unit) => {
            const price = getPrice(unit.id);
            const label = unit.abbreviation ?? unit.name;
            return (
              <div key={unit.id} className="grid gap-3 rounded-base border-2 border-border p-3">
                <div className="flex items-center justify-between gap-3">
                  <Label 
                    htmlFor={`edit-unit-${unit.id}`} 
                    className="cursor-pointer">{label}
                  </Label>
                  <Switch
                    id={`edit-unit-${unit.id}`}
                    checked={price.enabled}
                    disabled={price.locked}
                    onCheckedChange={(checked) => setUnitEnabled(unit.id, checked)}
                  />
                </div>
                {price.enabled && (
                  <div className="grid grid-cols-4 gap-2">
                    {(["valueA", "valueB", "valueC", "valueD"] as const).map((k, i) => (
                      <div key={k} className="grid gap-1">
                        <Label 
                          htmlFor={`edit-${unit.id}-${k}`}>{["A", "B", "C", "D"][i]}
                        </Label>

                        <Input
                          id={`edit-${unit.id}-${k}`}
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

          <div className="mb-4 flex justify-end gap-2">
            <Button type="button" variant="neutral" onClick={onClose}>Cerrar</Button>
            <Button type="submit" disabled={!canSubmit}>
              {isSaving ? "Guardando..." : "Guardar"}
            </Button>
          </div>
        </div>
      </form>
    </>
  );
};
