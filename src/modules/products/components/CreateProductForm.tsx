import { Button } from "@shadcn/components/ui/button";
import { DialogClose, DialogFooter, DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import { Input } from "@shadcn/components/ui/input";
import { Label } from "@shadcn/components/ui/label";
import { useCreateProductFormStore} from "../stores/useCreateProductFormStore";
import { useUnitMeasures } from "@/modules/unit-measures/hooks/useUnitMeasures";
import { Switch, toast } from "@/libraries/shadcn/components/ui";
import { useProducts } from "../hooks/useProducts";
import type { CreateProductPriceRequest } from "../actions/create-product.action";
import { useSearchParams } from "react-router";
import { isAxiosError } from "axios";


export const CreateProductForm = () => {

  const { createProductMutation } = useProducts();
  const { getUnitQuery } = useUnitMeasures();
  const [searchParams, setSearchParams] = useSearchParams();

  const name           = useCreateProductFormStore(s => s.name);
  const setUnitActives = useCreateProductFormStore(s => s.setUnitActives);
  const prices         = useCreateProductFormStore(s => s.prices);
  const setName        = useCreateProductFormStore(s => s.setName);
  const setPriceValue  = useCreateProductFormStore(s => s.setPriceValue);
  const reset          = useCreateProductFormStore(s => s.reset)

  const unitMeasures = getUnitQuery.data ?? [];
  const unitOptions = (unitMeasures).filter((u) => u.isActive);

  const hasName = name.trim().length > 0;
  const hasMinPrice =
    prices.length > 0 &&
    prices.every((p) =>
      [p.valueA, p.valueB, p.valueC, p.valueD].some((v) => v.trim() !== ""),
    );

  const canSubmit = hasName && hasMinPrice && !createProductMutation.isPending;

  const toOptionalNumber = (value: string): number | undefined => {
    const v = value.trim();
    if (v === "") return undefined;
    const n = Number(v);
    return Number.isNaN(n) 
      ? undefined 
      : n;
};

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      name: name.trim(),
      prices: prices.map((p) => {
        const price:CreateProductPriceRequest = { unitMeasureId: p.unitId };

        const a = toOptionalNumber(p.valueA);
        const b = toOptionalNumber(p.valueB);
        const c = toOptionalNumber(p.valueC);
        const d = toOptionalNumber(p.valueD);

        if (a !== undefined) price.valueA = a;
        if (b !== undefined) price.valueB = b;
        if (c !== undefined) price.valueC = c;
        if (d !== undefined) price.valueD = d;

        return price;
      }),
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


  const onClose = () => {
    const params = new URLSearchParams(searchParams);
    params.delete("create");
    setSearchParams(params);
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>Crear material</DialogTitle>
      </DialogHeader>
      <form onSubmit={onSubmit} className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="create-product-name">Nombre</Label>
          <Input 
            id="create-product-name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} required 
          />
        </div>

        <div className="grid gap-3">
          <p className="font-heading text-sm">Precios por unidad</p>
          {
            unitOptions.length === 0 && 
            <p className="text-sm">No hay unidades activas.</p>
          }

          {
            unitOptions.map((unit) => {
              const label    = unit.abbreviation ?? unit.name;
              const isActive = prices.some(p => p.unitId === unit.id);
              const price    = prices.find(p => p.unitId === unit.id);

              return (
                <div 
                  key={unit.id} 
                  className="grid gap-3 rounded-base border-2 border-border p-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <Label 
                      htmlFor={`unit-${unit.id}`} 
                      className="cursor-pointer"
                    >{label}</Label>
                    <Switch
                      id={`unit-${unit.id}`}
                      checked={isActive}
                      onCheckedChange={(checked) => setUnitActives(unit.id, !!checked)}
                    />
                  </div>
                  {
                    isActive && price &&
                    <div className="grid grid-cols-4 gap-2">
                    {(["valueA", "valueB", "valueC", "valueD"] as const).map((k, i) => (
                      <div 
                        key={k} 
                        className="grid gap-1"
                      >
                        <Label htmlFor={`create-${unit.id}-${k}`}>{["A", "B", "C", "D"][i]}</Label>
                        <Input
                          id={`create-${unit.id}-${k}`}
                          type="number"
                          step="0.01"
                          value={price[k]}
                          onChange={(e) => setPriceValue(unit.id, k, e.target.value)}
                        />
                      </div>
                    ))}
                  </div>
                  }
                </div>
              )
            })
          }
          
        </div>

        <DialogFooter>
          <DialogClose 
            render={
              <Button 
                type="button" 
                variant="neutral" 
                onClick={reset}
              />
            }
          >Cancelar</DialogClose>
          <Button type="submit" disabled={!canSubmit}>
            {createProductMutation.isPending ? "Creando..." : "Crear"}
          </Button>
        </DialogFooter>
      </form>
    </>
  );
};
