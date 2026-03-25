import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ProductEdit } from "@/products/components/ProductEdit";
import { useGetProducts } from "@/products/hooks/useGetProducts";
import type { ProductResponse } from "@/products/types/productsResponse";
import { Pencil } from "lucide-react";
import { useSearchParams } from "react-router";


const statusConfig: Record<number, { label: string; className: string }> = {
  0: { label: "Inactivo",  className: "bg-red-100 text-red-700 border-red-200" },
  1: { label: "Activo",    className: "bg-green-100 text-green-700 border-green-200" },
  2: { label: "Archivado", className: "bg-gray-100 text-gray-700 border-gray-200" },
};

export const ProductsPage = () => {

  const {data: materials } = useGetProducts();

  const [_, setSearchParams] = useSearchParams();
  const handleEditClick = (id: string) => setSearchParams({ edit: id });
  console.log(_);
  return (
    <div className="container mx-auto">
      <h1 className="text-2xl font-bold mb-4">Lista de materiales registrados</h1>
      <Table>
        <TableHeader>
          <TableRow>
            {/* <TableHead className="w-[100px]">Invoice</TableHead> */}
            <TableHead>Nombre</TableHead>
            <TableHead>Unidad</TableHead>
            <TableHead>Precios A</TableHead>
            <TableHead>Precios B</TableHead>
            <TableHead>Precios C</TableHead>
            <TableHead>Precios D</TableHead>

            <TableHead className="text-right">Estado</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>

          {
            materials?.map((material: ProductResponse) => (
              <TableRow key={material.id}>
                <TableCell>{material.name}</TableCell>
                <TableCell>{material.prices[0].unitMeasure}</TableCell>
                <TableCell>{material.prices[0].valueA.toFixed(4)}</TableCell>
                <TableCell>{material.prices[0].valueB.toFixed(4)}</TableCell>
                <TableCell>{material.prices[0].valueC.toFixed(4)}</TableCell>
                <TableCell>{material.prices[0].valueD.toFixed(4)}</TableCell>
                <TableCell className="text-right">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
                      statusConfig[material.status]?.className || "bg-gray-50"
                    }`}>
                    {statusConfig[material.status]?.label || "Desconocido"}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="outline"
                    onClick={() => handleEditClick(material.id)}
                  ><Pencil /></Button>
                </TableCell>
              </TableRow>
            ))
          }
          
        </TableBody>
      </Table>

      <ProductEdit/>
    </div>
  )
}
