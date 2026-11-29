import { Button } from "@shadcn/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@shadcn/components/ui/table";
import { Eye, Pencil, Plus, Trash2 } from "lucide-react";
import { useSearchParams }      from "react-router";
import { ActionsProductModal }  from "../../components/ActionsProductModal";
import type { ProductResponse } from "../../types/product.response";
import { useProducts }          from "../../hooks/use-products";

export const ProductsPage = () => {

  const { getProductsQuery } = useProducts();
  const [, setSearchParams]  = useSearchParams();
  const products = getProductsQuery.data?.data ?? [];

  const openAction = (action: "view" | "edit" | "delete", id: string) => {
    setSearchParams({ [action]: id });
  };

  return (
    <div className="container mx-auto">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Materiales</h1>
        <Button 
          className="bg-green-300 text-black hover:bg-green-300" 
          onClick={() => setSearchParams({ create: "true" })}
          >
          <Plus />
          Crear
        </Button>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nombre</TableHead>
            <TableHead>Precio</TableHead>
            <TableHead>Unidad</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {
            products.map((product: ProductResponse) => (
              <TableRow key={product.id}>
                <TableCell>{product.name}</TableCell>
                <TableCell>{product.price.priceNormal}</TableCell>
                <TableCell>{product.price.unitMeasure?.abbreviation}</TableCell>
                <TableCell>
                  <span 
                    className={`px-2 py-1 rounded-full text-xs font-medium border ${product.isActive ? "bg-green-100 text-green-700 border-green-200" : "bg-gray-100 text-gray-700 border-gray-200"}`}>
                    {product.isActive ? "Activo" : "Inactivo"}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-2">
                    <Button 
                      size="icon-sm" 
                      className="bg-blue-500 text-white" 
                      onClick={() => openAction("view", product.id)} 
                      aria-label="Ver material"
                    >
                      <Eye />
                    </Button>

                    <Button 
                      size="icon-sm" 
                      className="bg-yellow-400 text-black" 
                      onClick={() => openAction("edit", product.id)} 
                      aria-label="Editar material"
                    >
                      <Pencil />
                    </Button>

                    <Button 
                      size="icon-sm" 
                      variant="destructive" 
                      onClick={() => openAction("delete", product.id)} 
                      aria-label="Eliminar material"
                    >
                      <Trash2 />
                    </Button>

                  </div>
                </TableCell>
              </TableRow>
          ))}
        </TableBody>
      </Table>
      <ActionsProductModal />
    </div>
  );
};
