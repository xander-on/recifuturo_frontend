import { Button } from "@shadcn/components/ui/button";
import { DialogClose, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@shadcn/components/ui/dialog";
import { useProducts } from "../hooks/use-products";
import { useSearchParams } from "react-router";
import { toast } from "@/libraries/shadcn/components/ui";

export const DeleteProductForm = () => {
  
  const [searchParams, setSearchParams] = useSearchParams();
  const productId = searchParams.get('delete');
  
  const {deleteProductMutation} = useProducts();
  const { searchProductQuery }  = useProducts({id:productId ?? ""});
  const product = searchProductQuery.data ?? null;

  const onDelete = () => {
    product && deleteProductMutation.mutate(product.id, {
      onSuccess: () => {
        toast.add({ 
          title: "Material Eliminado", 
          type: "success" 
        });
        onClose();
      },
      onError: () => {
        toast.add({ 
          title: "Error al eliminar material",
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

  if (!product) 
    return <p className="text-sm font-base">
      Material no encontrado.
    </p>;

  return (
    <>
      <DialogHeader>
        <DialogTitle>Eliminar material</DialogTitle>
        <DialogDescription>
          ¿Seguro que deseas eliminar <span className="font-heading">
              { product.name.toLocaleUpperCase()}
            </span>?
        </DialogDescription>
      </DialogHeader>

      <DialogFooter>
        <DialogClose render={
          <Button type="button" variant="neutral" />
        }>Cancelar</DialogClose>
        <Button 
          variant="destructive" 
          onClick={onDelete} 
          disabled={deleteProductMutation.isPending}
        >
          {
            deleteProductMutation.isPending 
              ? "Eliminando..." 
              : "Eliminar"
            }
        </Button>
      </DialogFooter>
    </>
  );
};
