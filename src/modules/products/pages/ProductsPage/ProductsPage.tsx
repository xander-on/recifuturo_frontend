import { Button } from "@shadcn/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@shadcn/components/ui/table";
import { ProductEdit } from "@/modules/products/components/ProductEdit";
import { useGetProducts } from "@/modules/products/hooks/useGetProducts";
import type { ProductResponse } from "@/modules/products/types/productsResponse";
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
        
      </Table>

      <ProductEdit/>
    </div>
  )
}
