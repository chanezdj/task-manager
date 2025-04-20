import axiosClient from "@/api/axiosClient";

export const DASHBOARD_ENDPOINTS = {
  srByMonth: "/dashboard/sr-by-month",
  srByWeight: "/dashboard/sr-by-weight",
  srByChannel: "/dashboard/sr-by-channel",
  srByStatus: "/dashboard/sr-by-status",
};

export const DashboardApi = {
  srByMonth: (year?: number) =>
    axiosClient.get(DASHBOARD_ENDPOINTS.srByMonth, {
      params: year ? { year } : {},
    }),

  srByWeight: (year?: number) =>
    axiosClient.get(DASHBOARD_ENDPOINTS.srByWeight, {
      params: year ? { year } : {},
    }),
  srByStatus: (year?: number) =>
    axiosClient.get(DASHBOARD_ENDPOINTS.srByStatus, {
      params: year ? { year } : {},
    }),

  srByChannel: (year?: number) =>
    axiosClient.get(DASHBOARD_ENDPOINTS.srByChannel, {
      params: year ? { year } : {},
    }),
};
