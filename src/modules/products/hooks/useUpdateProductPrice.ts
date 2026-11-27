import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProductPriceAction, type UpdateProductPriceRequest } from "../actions/update-product-price.action";

export const useUpdateProductPrice = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, payload }: { productId: string; payload: UpdateProductPriceRequest }) =>
      updateProductPriceAction(productId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
};
