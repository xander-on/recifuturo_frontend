import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteRecyclerAction } from "../actions/delete-recycler.action";

export const useDeleteRecycler = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteRecyclerAction(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["recyclers"] });
    },
  });
};
