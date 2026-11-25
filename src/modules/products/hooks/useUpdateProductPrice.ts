import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProductPriceAction, type UpdateProductPriceRequest } from "../actions/update-product-price.action";

export const useUpdateProductPrice = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ priceId, payload }: { priceId: string; payload: UpdateProductPriceRequest }) =>
      updateProductPriceAction(priceId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
};
