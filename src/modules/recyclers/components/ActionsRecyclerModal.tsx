import { Dialog, DialogContent } from "@shadcn/components/ui/dialog";
import { useSearchParams } from "react-router";
// import { useGetRecyclers } from "../hooks/useGetRecyclers";
// import { CreateRecyclerForm } from "./CreateRecyclerForm";
// import { DeleteRecyclerForm } from "./DeleteRecyclerForm";
// import { UpdateRecyclerForm } from "./UpdateRecyclerForm";
import { ViewRecyclerForm } from "./ViewRecyclerForm";

const ACTIONS = ["view", "create", "edit", "delete"] as const;

export const ActionsRecyclerModal = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const action = ACTIONS.find((key) => searchParams.has(key));

  const onOpenChange = (isOpen:boolean) => {
    if (isOpen) return;
    // if (action === "create") resetCreate();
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
        {/* {action === "create" && <CreateRecyclerForm onClose={onClose} />} */}
        {action === "view" && <ViewRecyclerForm />}
        {/* {action === "edit" && <UpdateRecyclerForm recycler={recycler} onClose={onClose} />} */}
        {/* {action === "delete" && <DeleteRecyclerForm recycler={recycler} onClose={onClose} />} */}
      </DialogContent>
    </Dialog>
  );
};
