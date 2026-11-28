import { Button } from "@shadcn/components/ui/button";
import { DialogClose, DialogFooter, DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import { Input } from "@shadcn/components/ui/input";
import { Label } from "@shadcn/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/libraries/shadcn/components/ui";
import { useCreateProduct } from "../hooks/use-form-create-product";


const priceFields = [
  { field: "priceNormal", label: "Normal" },
  { field: "priceLow",    label: "Bajo" },
  { field: "priceHigh",   label: "Alto" },
] as const;

export const CreateProductForm = () => {
  
  const { 
    unitMeasureOptions, 
    name, price, unit, 
    setName, setUnit,

    canSubmit, onSetPrice, onSubmit, reset,
    createProductMutation,
  } = useCreateProduct();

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
            onChange={(e) => setName(e.target.value.toLocaleUpperCase())} required 
          />
        </div>

        <div className="grid gap-3">

          <div className="grid gap-2">
            <Label>Unidad de medida</Label>
            <Select
              items={unitMeasureOptions}
              value={unit || null}
              onValueChange={(value) => value && setUnit(value)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Seleccione una unidad" />
              </SelectTrigger>
              <SelectContent>
                {
                  unitMeasureOptions.map(unit =>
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
            unit &&
            <div className="grid gap-3 rounded-base border-2 border-border p-3">
              <div className="grid grid-cols-3 gap-2">
                {
                  priceFields.map(({ field, label }) => (
                    <div 
                      key={field} 
                      className="grid gap-1"
                    >
                      <Label htmlFor={`create-${unit}-${field}`}>
                        {label}{field === "priceNormal" && " *"}
                      </Label>
                      <Input
                        id={`create-${unit}-${field}`}
                        type="number"
                        step="0.01"
                        required={field === "priceNormal"}
                        value={price[field]}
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
            {
              createProductMutation.isPending 
                ? "Creando..." 
                : "Crear"
            }
          </Button>
        </DialogFooter>
      </form>
    </>
  );
};
