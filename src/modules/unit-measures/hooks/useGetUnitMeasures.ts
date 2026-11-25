import { useQuery } from "@tanstack/react-query";
import { getUnitMeasuresAction } from "../actions/get-unit-measures.action";

export const useGetUnitMeasures = () => {
  return useQuery({
    queryKey: ["unit-measures"],
    queryFn: getUnitMeasuresAction,
    staleTime: 1000 * 60 * 5,
  });
};
