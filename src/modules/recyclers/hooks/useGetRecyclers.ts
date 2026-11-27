import { useQuery } from "@tanstack/react-query";
import { getRecyclersAction } from "../actions/get-recyclers.action";

export const useGetRecyclers = () => {
  return useQuery({
    queryKey: ["recyclers"],
    queryFn: () => getRecyclersAction(),
    staleTime: 1000 * 60 * 5,
  });
};
