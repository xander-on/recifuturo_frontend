import { Dialog, DialogContent } from "@shadcn/components/ui/dialog";
import { useSearchParams } from "react-router";
import { useGetProducts } from "../hooks/useGetProducts";
import { CreateProductForm } from "./CreateProductForm";
import { DeleteProductForm } from "./DeleteProductForm";
import { UpdateProductForm } from "./UpdateProductForm";
import { ViewProductForm } from "./ViewProductForm";

const ACTIONS = ["view", "create", "edit", "delete"] as const;
type Action = (typeof ACTIONS)[number];

export const ActionsProductModal = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data } = useGetProducts();

  const action = ACTIONS.find((key) => searchParams.has(key)) as Action | undefined;
  if (!action) return null;

  const id = searchParams.get(action);
  const product = action === "create" ? undefined : data?.data.find((p) => p.id === id);

  const onClose = () => {
    const params = new URLSearchParams(searchParams);
    params.delete(action);
    setSearchParams(params);
  };

  return (
    <Dialog open={Boolean(action)} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        {action === "create" && <CreateProductForm onClose={onClose} />}
        {action === "view" && <ViewProductForm product={product} />}
        {action === "edit" && <UpdateProductForm key={product?.id ?? "edit"} product={product} onClose={onClose} />}
        {action === "delete" && <DeleteProductForm product={product} onClose={onClose} />}
      </DialogContent>
    </Dialog>
  );
};
