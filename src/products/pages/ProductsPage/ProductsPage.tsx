import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useGetProducts } from "@/products/hooks/useGetProducts";
import type { ProductResponse } from "@/products/types/productsResponse";
import { Pencil } from "lucide-react";

export const ProductsPage = () => {

  const {data: materials } = useGetProducts();

  return (
    <div>
      {/* <pre>{ JSON.stringify(materials) }</pre> */}
      <h1>Lista de materiales registrados</h1>

      <Table>
        <TableHeader>
          <TableRow>
            {/* <TableHead className="w-[100px]">Invoice</TableHead> */}
            <TableHead>Nombre</TableHead>
            <TableHead>Precios</TableHead>
            <TableHead className="text-right">Estado</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>

          {
            materials?.map((material: ProductResponse) => (
              <TableRow key={material.id}>
                <TableCell>{material.name}</TableCell>
                <TableCell>{`${material.prices[0].value} - ${material.prices[0].unitMeasure}` }</TableCell>
                <TableCell className="text-right">{material.status}</TableCell>
                <TableCell className="text-right">
                  <Button><Pencil /></Button>
                </TableCell>
              </TableRow>
            ))
          }
          
        </TableBody>
      </Table>
    </div>
  )
}
