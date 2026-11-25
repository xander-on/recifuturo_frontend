import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createRecyclerAction, type CreateRecyclerRequest } from "../actions/create-recycler.action";

export const useCreateRecycler = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateRecyclerRequest) => createRecyclerAction(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["recyclers"] });
    },
  });
};
