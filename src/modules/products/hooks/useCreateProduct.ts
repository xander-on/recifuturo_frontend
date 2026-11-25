import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProductAction, type CreateProductRequest } from "../actions/create-product.action";

export const useCreateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateProductRequest) => createProductAction(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
};
