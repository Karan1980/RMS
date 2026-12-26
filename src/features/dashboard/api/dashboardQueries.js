import { useQuery } from "@tanstack/react-query";
import { FlowingWell, NotFlowingWell, totalWells } from "../../../apis/wellService";

const dashboardKeys = {
  totalWells: ["dashboard", "total-wells"],
  flowingWells: ["dashboard", "flowing-wells"],
  notFlowingWells: ["dashboard", "not-flowing-wells"],
};

export const useTotalWellsQuery = () =>
  useQuery({ queryKey: dashboardKeys.totalWells, queryFn: totalWells });

export const useFlowingWellsQuery = () =>
  useQuery({ queryKey: dashboardKeys.flowingWells, queryFn: FlowingWell });

export const useNotFlowingWellsQuery = () =>
  useQuery({ queryKey: dashboardKeys.notFlowingWells, queryFn: NotFlowingWell });
