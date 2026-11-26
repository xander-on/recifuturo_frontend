import { Dialog, DialogContent } from "@shadcn/components/ui/dialog";
import { CreateProductForm } from "./CreateProductForm";
import { DeleteProductForm } from "./DeleteProductForm";
import { UpdateProductForm } from "./UpdateProductForm";
import { ViewProductForm } from "./ViewProductForm";
import { useSearchParams } from "react-router";
import { useCreateProductFormStore } from "../stores/useCreateProductFormStore";

const ACTIONS = ["view", "create", "edit", "delete"] as const;

export const ActionsProductModal = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const action = ACTIONS.find((key) => searchParams.has(key));

  const resetCreate = useCreateProductFormStore((s) => s.reset);

  const onOpenChange = (isOpen:boolean) => {
    if (isOpen) return;
    if (action === "create") resetCreate();
    const params = new URLSearchParams(searchParams);
    params.delete(action ?? "");
    setSearchParams(params);
  }

  if (!action) return null;

  return (
    <Dialog 
      open={Boolean(action)} 
      onOpenChange={onOpenChange}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        {action === "create" && <CreateProductForm  />}
        {action === "view"   && <ViewProductForm />}
        {action === "edit"   && <UpdateProductForm />}
        {/* {action === "delete" && <DeleteProductForm />} */}
      </DialogContent>
    </Dialog>
  );
};
