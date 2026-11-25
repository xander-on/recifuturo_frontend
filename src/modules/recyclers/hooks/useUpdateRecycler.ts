import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateRecyclerAction, type UpdateRecyclerRequest } from "../actions/update-recycler.action";

export const useUpdateRecycler = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateRecyclerRequest }) =>
      updateRecyclerAction(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["recyclers"] });
    },
  });
};
