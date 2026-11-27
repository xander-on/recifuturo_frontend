import { Button } from "@shadcn/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@shadcn/components/ui/table";
import { Eye, Pencil, Plus, Trash2 } from "lucide-react";
import { useSearchParams } from "react-router";
import type { RecyclerResponse } from "@/modules/recyclers/types/recyclersResponse";
import { useRecyclers } from "../../hooks/use-recyclers";
import { ActionsRecyclerModal } from "../../components/ActionsRecyclerModal";

const genderConfig: Record<number, { label: string; className: string }> = {
  0: { label: "Desconocido", className: "bg-gray-100 text-gray-700 border-gray-200" },
  1: { label: "Masculino",   className: "bg-blue-100 text-blue-700 border-blue-200" },
  2: { label: "Femenino",    className: "bg-pink-100 text-pink-700 border-pink-200" },
};

export const RecyclersPage = () => {
  const { getRecyclersQuery } = useRecyclers();
  const [, setSearchParams] = useSearchParams();

  const recyclers = getRecyclersQuery.data?.data ?? [];

  const openAction = (action: "view" | "edit" | "delete", id: string) => {
    setSearchParams({ [action]: id });
  };

  return (
    <div className="container mx-auto">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Recicladores</h1>
        <Button
          className="bg-green-400" 
          onClick={() => setSearchParams({ create: "true" })}>
          <Plus />
          Crear
        </Button>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>CI</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead>Alias</TableHead>
            <TableHead>Género</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {
            recyclers?.map((recycler: RecyclerResponse) => (
              <TableRow key={recycler.id}>
                <TableCell>{recycler.ci || "-"}</TableCell>
                <TableCell>{recycler.name}</TableCell>
                <TableCell>{recycler.alias || "-"}</TableCell>
                <TableCell>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium border ${
                      genderConfig[recycler.gender]?.className || "bg-gray-50"
                    }`}
                  >
                    {genderConfig[recycler.gender]?.label || "Desconocido"}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-2">
                    <Button
                      size="icon-sm"
                      className="bg-blue-500 text-white"
                      onClick={() => openAction("view", recycler.id)}
                      aria-label="Ver reciclador"
                    >
                      <Eye />
                    </Button>
                    <Button
                      size="icon-sm"
                      className="bg-yellow-400 text-black"
                      onClick={() => openAction("edit", recycler.id)}
                      aria-label="Editar reciclador"
                    >
                      <Pencil />
                    </Button>
                    <Button
                      size="icon-sm"
                      variant="destructive"
                      onClick={() => openAction("delete", recycler.id)}
                      aria-label="Eliminar reciclador"
                    >
                      <Trash2 />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
          ))}
        </TableBody>
      </Table>
      <ActionsRecyclerModal />
    </div>
  );
};
