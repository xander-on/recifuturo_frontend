import { useQuery } from "@tanstack/react-query";
import { getUnitMeasuresAction } from "../actions/get-unit-measures.action";

export const useUnitMeasures = () => {

  const getUnitQuery = useQuery({
    queryKey: ["unit-measures"],
    queryFn: getUnitMeasuresAction,
    staleTime: 1000 * 60 * 5,
  });


  return {
    getUnitQuery
  }
};
