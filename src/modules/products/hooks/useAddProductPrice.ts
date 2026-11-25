import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addProductPriceAction, type AddProductPriceRequest } from "../actions/add-product-price.action";

export const useAddProductPrice = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, payload }: { productId: string; payload: AddProductPriceRequest }) =>
      addProductPriceAction(productId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
};
