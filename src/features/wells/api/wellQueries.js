import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addInstallation,
  addLocation,
  addWellNum,
  deviceData,
  getAllInstallation,
  getLocation,
  saveWellDetails,
} from "../../../apis/wellService";
import { queryKeys } from "../../../shared/lib/queryKeys";

export const useLocationsQuery = (organizationName) =>
  useQuery({
    queryKey: queryKeys.wells.locations(organizationName),
    queryFn: () => getLocation(organizationName),
    enabled: Boolean(organizationName),
  });

export const useInstallationsQuery = (location, organizationName) =>
  useQuery({
    queryKey: queryKeys.wells.installations(organizationName, location),
    queryFn: () => getAllInstallation(location, organizationName),
    enabled: Boolean(location && organizationName),
  });

export const useDeviceDataQuery = (organizationName) =>
  useQuery({
    queryKey: queryKeys.wells.deviceData(organizationName),
    queryFn: () => deviceData(organizationName),
    enabled: Boolean(organizationName),
  });

export function useWellMutations(organizationName) {
  const queryClient = useQueryClient();
  const invalidateWells = () => queryClient.invalidateQueries({ queryKey: queryKeys.wells.all });

  return {
    addLocation: useMutation({ mutationFn: addLocation, onSuccess: invalidateWells }),
    addInstallation: useMutation({ mutationFn: addInstallation, onSuccess: invalidateWells }),
    addWellNumber: useMutation({ mutationFn: addWellNum, onSuccess: invalidateWells }),
    saveWellDetails: useMutation({ mutationFn: saveWellDetails, onSuccess: invalidateWells }),
  };
}
