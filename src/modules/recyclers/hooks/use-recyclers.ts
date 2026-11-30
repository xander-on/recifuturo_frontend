import { useMutation, useQuery } from "@tanstack/react-query";
import { updateRecyclerAction, } from "../actions/update-recycler.action";
import { getRecyclersAction } from "../actions/get-recyclers.action";
import { searchRecyclerAction, type FilterSearchRecyclers } from "../actions/search-recycler.action";
import { createRecyclerAction } from "../actions/create-recycler.action";
import { deleteRecyclerAction } from "../actions/delete-recycler.action";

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

  const createRecyclerMutation = useMutation({
    mutationFn: createRecyclerAction,
    onSuccess: () => getRecyclersQuery.refetch(),
  });

  const updateRecyclerMutation = useMutation({
    mutationFn: updateRecyclerAction,
    onSuccess: () => getRecyclersQuery.refetch(),
  });

  const deleteRecyclerMutation =  useMutation({
    mutationFn: deleteRecyclerAction,
    onSuccess: () => getRecyclersQuery.refetch(),
  });


  return {
    getRecyclersQuery,
    searchRecyclerQuery,
    createRecyclerMutation,
    updateRecyclerMutation,
    deleteRecyclerMutation
  }
}
