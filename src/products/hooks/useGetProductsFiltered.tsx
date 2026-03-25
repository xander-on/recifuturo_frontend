import { useQuery } from "@tanstack/react-query";
import { getProductsFilteredAction, type Productfilters } from "../actions/get-products-filtered.action";



export const useGetProductsFiltered = (filters?: Productfilters) => {
  return useQuery({
    queryKey: ['productsFiltered'],
    queryFn: () => getProductsFilteredAction(filters),
    staleTime: 1000 * 60 * 5,
  });
};