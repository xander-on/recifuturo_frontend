import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProductAction } from "../actions/delete-product.action";

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteProductAction(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
};
