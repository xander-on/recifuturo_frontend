import { Button } from "@shadcn/components/ui/button";
import { DialogClose, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import { useDeleteProduct } from "../hooks/useDeleteProduct";
import type { ProductResponse } from "../types/productsResponse";

interface Props {
  product?: ProductResponse;
  onClose: () => void;
}

export const DeleteProductForm = ({ product, onClose }: Props) => {
  const deleteProduct = useDeleteProduct();

  if (!product) {
    return <p className="text-sm font-base">Material no encontrado.</p>;
  }

  const onDelete = () => {
    deleteProduct.mutate(product.id, { onSuccess: onClose });
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>Eliminar material</DialogTitle>
        <DialogDescription>
          ¿Seguro que deseas eliminar <span className="font-heading">{product.name}</span>?
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <DialogClose render={<Button type="button" variant="neutral" />}>Cancelar</DialogClose>
        <Button variant="destructive" onClick={onDelete} disabled={deleteProduct.isPending}>
          {deleteProduct.isPending ? "Eliminando..." : "Eliminar"}
        </Button>
      </DialogFooter>
    </>
  );
};
