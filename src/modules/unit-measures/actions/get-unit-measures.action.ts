import { backendApi } from "@/config/api/backend-api";
import type { UnitMeasureResponse } from "../types/unit-measure.response";

export const getUnitMeasuresAction = async () => {
  const { data } = await backendApi.get<UnitMeasureResponse[]>("/unit-measures");
  return data;
};
