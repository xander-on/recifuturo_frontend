import { useMutation, useQuery } from "@tanstack/react-query"
import { searchProductAction, type FilterSearchProducts } from "../actions/search-products.action";
import { getProductsAction } from "../actions/get-products.action";
import { createProductAction } from "../actions/create-product.action";


const staleTime = 1000*60*5

export const useProducts = (filters:FilterSearchProducts = {}) =>{

  const getProductsQuery = useQuery({
    queryKey: ['get-products'],
    queryFn: getProductsAction,
    staleTime
  });

  const searchProductQuery = useQuery({
    queryKey: ['search-product', filters],
    queryFn: ()=> searchProductAction(filters),
    staleTime
  });
  

  const createProductMutation =  useMutation({
    mutationFn: createProductAction,
    onSuccess: () => getProductsQuery.refetch(),
  });


  return {
    getProductsQuery,
    searchProductQuery,
    createProductMutation
  }
}