import axiosClient from "@/api/axiosClient";

export const DASHBOARD_ENDPOINTS = {
  srByMonth: "/dashboard/sr-by-month",
  srByWeight: "/dashboard/sr-by-weight",
  srByChannel: "/dashboard/sr-by-channel",
  srByStatus: "/dashboard/sr-by-status",

  ProjectsByYear: "/dashboard/project-by-year",
  AllByUser: "/dashboard/activities-by-typeAndWeight",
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
  projectByYear: (year?: number) =>
    axiosClient.get(DASHBOARD_ENDPOINTS.ProjectsByYear, {
      params: year ? { year } : {},
    }),
  AllByUser: (year?: number, user_id?: number) =>
    axiosClient.get(DASHBOARD_ENDPOINTS.AllByUser, {
      params: {
        ...(year && { year }),
        ...(user_id && { user_id }),
      },
    }),
};
