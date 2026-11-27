import { useMutation, useQuery } from "@tanstack/react-query";
import { updateRecyclerAction } from "../actions/update-recycler.action";
import { getRecyclersAction } from "../actions/get-recyclers.action";
import { searchRecyclerAction, type FilterSearchRecyclers } from "../actions/search-recycler.action";



const staleTime = 1000*60*5;

export const useRecyclers = (filters:FilterSearchRecyclers = {}) => {

  const getRecyclersQuery = useQuery({
    queryKey: ['get-recyclers'],
    queryFn: getRecyclersAction,
    staleTime
  });

  const searchRecyclerQuery = useQuery({
    queryKey: ['search-product', filters],
    queryFn: ()=> searchRecyclerAction(filters),
    staleTime
  });

  // const updateRecyclerMutation = useMutation({
  //   mutationFn: updateRecyclerAction,
  //   onSuccess: () => ,
  // });


  return {
    getRecyclersQuery,
    searchRecyclerQuery
  }
}
