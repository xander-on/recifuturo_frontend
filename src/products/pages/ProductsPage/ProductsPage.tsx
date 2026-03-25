import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ProductEdit } from "@/products/components/ProductEdit";
import { useGetProducts } from "@/products/hooks/useGetProducts";
import type { ProductResponse } from "@/products/types/productsResponse";
import { Pencil } from "lucide-react";
import { useSearchParams } from "react-router";

export const ProductsPage = () => {

  const {data: materials } = useGetProducts();

  const [_, setSearchParams] = useSearchParams();
  const handleEditClick = (id: string) => setSearchParams({ edit: id });
  console.log(_);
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
