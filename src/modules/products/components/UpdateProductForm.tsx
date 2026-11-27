import { useEffect, useState } from "react";
import { Button } from "@shadcn/components/ui/button";
import { DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import { Input } from "@shadcn/components/ui/input";
import { Label } from "@shadcn/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@shadcn/components/ui/select";
import { Switch } from "@shadcn/components/ui/switch";
import type { ProductResponse } from "../types/product.response";
import { useSearchParams } from "react-router";
import { useProducts } from "../hooks/use-products";
import { useUnitMeasures } from "@/modules/unit-measures/hooks/useUnitMeasures";



export const UpdateProductForm = () => {
  
  const [searchParams, setSearchParams] = useSearchParams();
  const productId = searchParams.get('edit');

  const { searchProductQuery } = useProducts({id:productId ?? ""});
  const { getUnitQuery } = useUnitMeasures()

  // console.log(searchProductQuery.data)

  const allUnits = getUnitQuery.data ?? [];

  const statusItems = [
    { value: "true", label: "Activo" },
    { value: "false", label: "Inactivo" },
  ];



  ///

  const onSaveAll = () => {}

  return (
    <>
      <DialogHeader>
        <DialogTitle>Editar material</DialogTitle>
      </DialogHeader>
      <form 
        onSubmit={onSaveAll} 
        className="grid gap-4 max-h-[70vh] pr-1"
      >
        <div className="grid gap-3">
          <div className="grid gap-2">
            <Label htmlFor="edit-product-name">Nombre</Label>
            {/* <Input id="edit-product-name" value={name} onChange={(e) => setName(e.target.value)} required /> */}
          </div>
          <div className="grid gap-2">
            <Label>Estado</Label>
            {/* <Select items={statusItems} value={isActive} onValueChange={(v) => v && setIsActive(v)}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="true">Activo</SelectItem>
                <SelectItem value="false">Inactivo</SelectItem>
              </SelectContent>
            </Select> */}
          </div>
        </div>

        <div className="grid gap-3">
          <p className="font-heading text-sm">Precios por unidad</p>
          {
            allUnits.length === 0 && 
            <p className="text-sm">No hay unidades disponibles.</p>
          }

          {
            allUnits.map((unit) => {
            // const price = getPrice(unit.id);
            const price = 1.1
            const label = unit.abbreviation ?? unit.name;
            return (
              <div key={unit.id} className="grid gap-3 rounded-base border-2 border-border p-3">
                <div className="flex items-center justify-between gap-3">
                  <Label htmlFor={`edit-unit-${unit.id}`} className="cursor-pointer">{label}</Label>
                  {/* <Switch
                    id={`edit-unit-${unit.id}`}
                    checked={price.enabled}
                    disabled={price.locked}
                    // onCheckedChange={(checked) => setUnitEnabled(unit.id, checked)}
                  /> */}
                </div>
                {/* {price.enabled && (
                  <div className="grid grid-cols-3 gap-2">
                    {(["priceLow", "priceNormal", "priceHigh"] as const).map((k, i) => (
                      <div key={k} className="grid gap-1">
                        <Label htmlFor={`edit-${unit.id}-${k}`}>{["Bajo", "Normal", "Alto"][i]}</Label>
                        <Input
                          id={`edit-${unit.id}-${k}`}
                          type="number"
                          step="0.01"
                          value={price[k]}
                          // onChange={(e) => updateUnitPrice(unit.id, { [k]: e.target.value })}
                        />
                      </div>
                    ))}
                  </div>
                )} */}
              </div>
            );
          })}
          <div className="mb-4 flex justify-end gap-2">
            {/* <Button 
              type="button" 
              variant="neutral" 
              onClick={onClose}
            >Cerrar</Button> */}

            <Button 
              type="submit" 
            >{ "Guardar"}
            </Button>
          </div>
        </div>

      </form>
    </>
  );
};
