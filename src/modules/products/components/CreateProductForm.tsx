import { Button } from "@shadcn/components/ui/button";
import { DialogClose, DialogFooter, DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import { Input } from "@shadcn/components/ui/input";
import { Label } from "@shadcn/components/ui/label";
import { useCreateProduct } from "../hooks/useCreateProduct";
import { useCreateProductFormStore} from "../stores/useCreateProductFormStore";
import { useUnitMeasures } from "@/modules/unit-measures/hooks/useUnitMeasures";
import { Switch } from "@/libraries/shadcn/components/ui";


export const CreateProductForm = () => {
  const createProduct = useCreateProduct();
  const { getUnitQuery } = useUnitMeasures();

  const name           = useCreateProductFormStore((s) => s.name);
  const setUnitActives = useCreateProductFormStore((s) => s.setUnitActives);
  const unitActives    = useCreateProductFormStore((s) => s.unitActives);
  const prices         = useCreateProductFormStore((s) => s.prices);
  const setName        = useCreateProductFormStore((s) => s.setName);
  const setPriceValue  = useCreateProductFormStore((s) => s.setPriceValue);

  const unitMeasures = getUnitQuery.data ?? [];
  const unitOptions = (unitMeasures).filter((u) => u.isActive);

  const hasName = name.trim().length > 0;
  const hasMinPrice =
    prices.length > 0 &&
    prices.every((p) =>
      [p.valueA, p.valueB, p.valueC, p.valueD].some((v) => v.trim() !== ""),
    );

  const canSubmit = hasName && hasMinPrice && !createProduct.isPending;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('submit')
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
              const label = unit.abbreviation ?? unit.name;
              const isActive = unitActives.includes(unit.id);
              const price = prices.find((p) => p.unitId === unit.id);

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
          <DialogClose render={<Button type="button" variant="neutral" />}>Cancelar</DialogClose>
          <Button type="submit" disabled={!canSubmit}>
            {createProduct.isPending ? "Creando..." : "Crear"}
          </Button>
        </DialogFooter>
      </form>
    </>
  );
};
