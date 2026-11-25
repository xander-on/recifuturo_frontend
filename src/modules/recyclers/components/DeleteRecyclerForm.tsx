import { Button } from "@shadcn/components/ui/button";
import { DialogClose, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import { useDeleteRecycler } from "../hooks/useDeleteRecycler";
import type { RecyclerResponse } from "../types/recyclersResponse";

interface Props {
  recycler?: RecyclerResponse;
  onClose: () => void;
}

export const DeleteRecyclerForm = ({ recycler, onClose }: Props) => {
  const deleteRecycler = useDeleteRecycler();

  if (!recycler) {
    return <p className="text-sm font-base">Reciclador no encontrado.</p>;
  }

  const onDelete = () => {
    deleteRecycler.mutate(recycler.id, {
      onSuccess: onClose,
    });
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>Eliminar reciclador</DialogTitle>
        <DialogDescription>
          ¿Seguro que deseas eliminar a <span className="font-heading text-foreground">{recycler.name}</span>? Esta acción no se puede deshacer.
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <DialogClose render={<Button variant="neutral" />}>Cancelar</DialogClose>
        <Button
          variant="destructive"
          onClick={onDelete}
          disabled={deleteRecycler.isPending}
        >
          {deleteRecycler.isPending ? "Eliminando..." : "Eliminar"}
        </Button>
      </DialogFooter>
    </>
  );
};
