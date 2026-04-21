
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { useSearchParams } from "react-router";
import { useGetProductsFiltered } from "../hooks/useGetProductsFiltered";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";


export const ProductEdit = () => {

  const [searchParams, setSearchParams] = useSearchParams();
  const productId = searchParams.get("edit");
  const isOpen = Boolean(productId);
  const closeDrawer = () => setSearchParams({});


  const { data: products, isLoading} = useGetProductsFiltered({ id: productId ?? undefined  });
  const product = products?.[0];


  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && closeDrawer()}>
      <DrawerContent>
        <div className="mx-auto w-full max-w-2xl">
          <DrawerHeader>
            <DrawerTitle>Editar Material</DrawerTitle>
            <DrawerDescription>
              Modifica los detalles del producto y sus precios.
            </DrawerDescription>
          </DrawerHeader>

          {isLoading ? (
            <div className="p-10 text-center">Cargando datos...</div>
          ) : (
            <div className="">

              <div className="flex my-3">
                <Label htmlFor="name" className="w-4/12">Nombre del Material</Label>
                <Input id="name" defaultValue={product?.name} />
              </div>


              <div className="grid grid-cols-2">

                <div className="flex my-3">
                  <Label htmlFor="unit" className="mr-8">Unidad de Medida</Label>
                  <Select defaultValue={product?.status.toString()}>
                    <SelectTrigger id="status">
                      <SelectValue placeholder="Seleccionar estado" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">Activo</SelectItem>
                      <SelectItem value="1">Inactivo</SelectItem>
                      <SelectItem value="2">Archivado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex my-3">
                  <Label htmlFor="status" className="mr-8">Estado</Label>
                  <Select defaultValue={product?.status.toString()}>
                    <SelectTrigger id="status">
                      <SelectValue placeholder="Seleccionar estado" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">Activo</SelectItem>
                      <SelectItem value="1">Inactivo</SelectItem>
                      <SelectItem value="2">Archivado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>


              {/* Fila 3: Precios en Grid de 4 columnas */}
              <div className="border-t pt-4 mt-4">
                <div className="flex my-3">
                  <Label htmlFor="valA" className="w-2/12">Precio A</Label>
                  <Input 
                    id="valA" 
                    type="number" 
                    step="0.0001" 
                    defaultValue={product?.prices[0]?.valueA.toFixed(4)} 
                    className="w-4/12"
                  />
                </div>
                <div className="flex my-3">
                  <Label htmlFor="valB" className="w-2/12">Precio B</Label>
                  <Input 
                    id="valB" 
                    type="number" 
                    step="0.0001" 
                    defaultValue={product?.prices[0]?.valueB.toFixed(4)} 
                    className="w-4/12"
                  />
                </div>
                <div className="flex my-3">
                  <Label htmlFor="valC" className="w-2/12">Precio C</Label>
                  <Input 
                    id="valC" 
                    type="number" 
                    step="0.0001" 
                    defaultValue={product?.prices[0]?.valueC.toFixed(4)} 
                    className="w-4/12"
                  />
                </div>
                <div className="flex my-3">
                  <Label htmlFor="valD" className="w-2/12">Precio D</Label>
                  <Input 
                    id="valD" 
                    type="number" 
                    step="0.0001" 
                    defaultValue={product?.prices[0]?.valueD.toFixed(4)}
                    className="w-4/12"
                  />
                </div>
              </div>
            </div>
          )}

          <DrawerFooter className="flex-row justify-end gap-2 border-t mt-4">
            <DrawerClose asChild>
              <Button variant="outline">Cancelar</Button>
            </DrawerClose>
            <Button className="w-32">Guardar Cambios</Button>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}



