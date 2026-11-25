import { Dialog, DialogContent } from "@shadcn/components/ui/dialog";
import { useSearchParams } from "react-router";
import { useGetRecyclers } from "../hooks/useGetRecyclers";
import { CreateRecyclerForm } from "./CreateRecyclerForm";
import { DeleteRecyclerForm } from "./DeleteRecyclerForm";
import { UpdateRecyclerForm } from "./UpdateRecyclerForm";
import { ViewRecyclerForm } from "./ViewRecyclerForm";

const ACTIONS = ["view", "create", "edit", "delete"] as const;
type Action = (typeof ACTIONS)[number];

export const ActionsRecyclerModal = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: recyclers } = useGetRecyclers();

  const action = ACTIONS.find((key) => searchParams.has(key)) as Action | undefined;
  if (!action) return null;

  const id = searchParams.get(action);
  const recycler = action === "create" ? undefined : recyclers?.find((r) => r.id === id);

  const onClose = () => {
    const params = new URLSearchParams(searchParams);
    params.delete(action);
    setSearchParams(params);
  };

  return (
    <Dialog
      open={Boolean(action)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent>
        {action === "create" && <CreateRecyclerForm onClose={onClose} />}
        {action === "view" && <ViewRecyclerForm recycler={recycler} />}
        {action === "edit" && <UpdateRecyclerForm recycler={recycler} onClose={onClose} />}
        {action === "delete" && <DeleteRecyclerForm recycler={recycler} onClose={onClose} />}
      </DialogContent>
    </Dialog>
  );
};
