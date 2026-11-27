import { Button } from "@shadcn/components/ui/button";
import { DialogClose, DialogFooter, DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import { Input } from "@shadcn/components/ui/input";
import { Label } from "@shadcn/components/ui/label";
import { useCreateProductFormStore} from "../stores/useCreateProductFormStore";
import { useUnitMeasures } from "@/modules/unit-measures/hooks/useUnitMeasures";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, toast } from "@/libraries/shadcn/components/ui";
import { useProducts } from "../hooks/useProducts";
import type { CreateProductPriceRequest, CreateProductRequest } from "../actions/create-product.action";
import { useSearchParams } from "react-router";
import { isAxiosError } from "axios";

const PRICE_FIELDS = [
  { field: "priceNormal", label: "Normal" },
  { field: "priceLow", label: "Bajo" },
  { field: "priceHigh", label: "Alto" },
] as const;


export const CreateProductForm = () => {

  const { createProductMutation } = useProducts();
  const { getUnitQuery } = useUnitMeasures();
  const [searchParams, setSearchParams] = useSearchParams();

  const name           = useCreateProductFormStore(s => s.name);
  const selectedUnitId = useCreateProductFormStore(s => s.selectedUnitId);
  const setSelectedUnit= useCreateProductFormStore(s => s.setSelectedUnit);
  const selectedPrice  = useCreateProductFormStore(s => s.price);
  const setName        = useCreateProductFormStore(s => s.setName);
  const setPriceValue  = useCreateProductFormStore(s => s.setPriceValue);
  const reset          = useCreateProductFormStore(s => s.reset)

  const unitMeasures = getUnitQuery.data ?? [];
  const unitOptions = unitMeasures
    .filter((u) => u.isActive)
    .map((u) => ({ value: u.id, label: u.abbreviation ?? u.name }));

  const hasName = name.trim().length > 0;
  const hasNormalPrice = selectedPrice != null &&
    selectedPrice.priceNormal.trim() !== "";

  const canSubmit = hasName && hasNormalPrice && !createProductMutation.isPending;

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

    if (!selectedPrice) return;

    const normal = toOptionalNumber(selectedPrice.priceNormal);
    if (normal === undefined) return;

    const price:CreateProductPriceRequest = {
      unitMeasureId: selectedPrice.unitId,
      priceNormal  : normal,
    };

    const low  = toOptionalNumber(selectedPrice.priceLow);
    const high = toOptionalNumber(selectedPrice.priceHigh);

    if (low  !== undefined) price.priceLow  = low;
    if (high !== undefined) price.priceHigh = high;

    const payload: CreateProductRequest = {
      name: name.trim(),
      price,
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
            onChange={(e) => setName(e.target.value.toLocaleUpperCase())} required 
          />
        </div>

        <div className="grid gap-3">
          {
            unitOptions.length === 0 && 
            <p className="text-sm">No hay unidades activas.</p>
          }

          <div className="grid gap-2">
            <Label>Unidad de medida</Label>
            <Select
              items={unitOptions}
              value={selectedUnitId || null}
              onValueChange={setSelectedUnit}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Seleccione una unidad" />
              </SelectTrigger>
              <SelectContent>
                {unitOptions.map((unit) => (
                  <SelectItem 
                    key={unit.value} 
                    value={unit.value}
                  >{unit.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {
            selectedPrice &&
            <div className="grid gap-3 rounded-base border-2 border-border p-3">
              <div className="grid grid-cols-3 gap-2">
                {
                  PRICE_FIELDS.map(({ field, label }) => (
                    <div 
                      key={field} 
                      className="grid gap-1"
                    >
                      <Label htmlFor={`create-${selectedUnitId}-${field}`}>
                        {label}{field === "priceNormal" && " *"}
                      </Label>
                      <Input
                        id={`create-${selectedUnitId}-${field}`}
                        type="number"
                        step="0.01"
                        required={field === "priceNormal"}
                        value={selectedPrice[field]}
                        onChange={(e) => setPriceValue(field, e.target.value)}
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
          <Button type="submit" disabled={!canSubmit}>
            {createProductMutation.isPending ? "Creando..." : "Crear"}
          </Button>
        </DialogFooter>
      </form>
    </>
  );
};
