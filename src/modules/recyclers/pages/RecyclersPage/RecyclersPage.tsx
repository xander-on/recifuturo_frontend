import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@shadcn/components/ui/table";
import { useGetRecyclers } from "@/modules/recyclers/hooks/useGetRecyclers";
import type { RecyclerResponse } from "@/modules/recyclers/types/recyclersResponse";

const genderConfig: Record<number, { label: string; className: string }> = {
  0: { label: "Desconocido", className: "bg-gray-100 text-gray-700 border-gray-200" },
  1: { label: "Masculino",   className: "bg-blue-100 text-blue-700 border-blue-200" },
  2: { label: "Femenino",    className: "bg-pink-100 text-pink-700 border-pink-200" },
};

export const RecyclersPage = () => {
  const { data: recyclers } = useGetRecyclers();


  console.log(recyclers);

  return (
    <div className="container mx-auto">
      <h1 className="text-2xl font-bold mb-4">Lista de recicladores registrados</h1>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>CI</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead>Alias</TableHead>
            <TableHead className="text-right">Género</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {recyclers?.map((recycler: RecyclerResponse) => (
            <TableRow key={recycler.id}>
              <TableCell>{recycler.ci || "-"}</TableCell>
              <TableCell>{recycler.name}</TableCell>
              <TableCell>{recycler.alias || "-"}</TableCell>
              <TableCell className="text-right">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium border ${
                    genderConfig[recycler.gender]?.className || "bg-gray-50"
                  }`}
                >
                  {genderConfig[recycler.gender]?.label || "Desconocido"}
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
