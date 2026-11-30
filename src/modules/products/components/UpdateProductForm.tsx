import { Button } from "@shadcn/components/ui/button";
import { DialogClose, DialogFooter, DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import { Input } from "@shadcn/components/ui/input";
import { Label } from "@shadcn/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/libraries/shadcn/components/ui";
import { useFormUpdateProduct } from "../hooks/use-form-update-product";


const priceFields = [
  { field: "priceNormal", label: "Normal" },
  { field: "priceLow",    label: "Bajo" },
  { field: "priceHigh",   label: "Alto" },
] as const;

export const UpdateProductForm = () => {
  const {
    unitOptions,
    name, unit, prices,
    setName, setUnit, onSetPrice,
    canSubmit, onSubmit, reset,
    queryIsLoading, notFound, mutationIsPending,
  } = useFormUpdateProduct();

  if (queryIsLoading) {
    return (
      <>
        <DialogHeader>
          <DialogTitle>Editar material</DialogTitle>
        </DialogHeader>
        <p className="text-sm">Cargando...</p>
      </>
    );
  }

  if (notFound) {
    return (
      <>
        <DialogHeader>
          <DialogTitle>Editar material</DialogTitle>
        </DialogHeader>
        <p className="text-sm">No hay producto</p>
      </>
    );
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>Editar material</DialogTitle>
      </DialogHeader>

      <form onSubmit={onSubmit} className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="edit-product-name">Nombre</Label>
          <Input
            id="edit-product-name"
            value={name}
            onChange={(e) => setName(e.target.value.toLocaleUpperCase())}
            required
          />
        </div>

        <div className="grid gap-3">
          <div className="grid gap-2">
            <Label>Unidad de medida</Label>
            <Select
              items={unitOptions}
              value={unit || null}
              onValueChange={(value) => value && setUnit(value)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Seleccione una unidad" />
              </SelectTrigger>
              <SelectContent>
                {
                  unitOptions.map((unit) =>
                    <SelectItem
                      key={unit.value}
                      value={unit.value}
                    >{unit.label}</SelectItem>
                  )
                }
              </SelectContent>
            </Select>
          </div>

          {
            prices &&
            <div className="grid gap-3 rounded-base border-2 border-border p-3">
              <div className="grid grid-cols-3 gap-2">
                {
                  priceFields.map(({ field, label }) => (
                    <div
                      key={field}
                      className="grid gap-1"
                    >
                      <Label htmlFor={`edit-${unit}-${field}`}>{label}</Label>
                      <Input
                        id={`edit-${unit}-${field}`}
                        type="number"
                        step="0.01"
                        value={prices[field]}
                        onChange={(e) => onSetPrice(field, e.target.value)}
                      />
                    </div>
                  ))}
              </div>
            </div>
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

          <Button
            type="submit"
            disabled={!canSubmit}
          >
            {mutationIsPending ? "Guardando..." : "Guardar"}
          </Button>
        </DialogFooter>
      </form>
    </>
  );
};
