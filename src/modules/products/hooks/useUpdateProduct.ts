import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProductAction, type UpdateProductRequest } from "../actions/update-product.action";

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateProductRequest }) =>
      updateProductAction(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
};
