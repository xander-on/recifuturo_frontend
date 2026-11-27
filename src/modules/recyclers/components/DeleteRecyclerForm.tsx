import { Button } from "@shadcn/components/ui/button";
import { DialogClose, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import { useSearchParams } from "react-router";
import { useRecyclers } from "../hooks/use-recyclers";
import { toast } from "@/libraries/shadcn/components/ui";


export const DeleteRecyclerForm = () => {

  const [searchParams, setSearchParams] = useSearchParams();
  const recyclerId = searchParams.get('delete');

  const { searchRecyclerQuery, deleteRecyclerMutation } = useRecyclers({id:recyclerId ?? ""});
  const recycler = searchRecyclerQuery.data ?? null;

  if (!recycler) {
    return <p className="text-sm font-base">Reciclador no encontrado.</p>;
  }

  const onDelete = () => {
    deleteRecyclerMutation.mutate(recycler.id, {
      onSuccess: () => {
        toast.add({ 
          title: "Reciclador Eliminado", 
          type: "success" 
        });
        onClose();
      },
      
      onError: () => {
        toast.add({ 
          title: "Error al eliminar reciclador",
          description: "Ocurrió un error inesperado.",
          type: "error",
        });
      },
    });
  };

  const onClose = () => {
    const params = new URLSearchParams(searchParams);
    params.delete("delete");
    setSearchParams(params);
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>Eliminar reciclador</DialogTitle>
        <DialogDescription>
          ¿Seguro que deseas eliminar a <span className="font-heading text-foreground">
            {recycler.name}
          </span>? Esta acción no se puede deshacer.
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <DialogClose render={<Button variant="neutral" />}>Cancelar</DialogClose>
        <Button
          variant="destructive"
          onClick={onDelete}
          disabled={deleteRecyclerMutation.isPending}
        >
          {deleteRecyclerMutation.isPending ? "Eliminando..." : "Eliminar"}
        </Button>
      </DialogFooter>
    </>
  );
};
