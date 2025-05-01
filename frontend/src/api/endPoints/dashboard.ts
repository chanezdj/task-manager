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
  srByMonth: (year?: number, service_id?: number) =>
    axiosClient.get(DASHBOARD_ENDPOINTS.srByMonth, {
      params: {
        ...(year && { year }),
        ...(service_id && { service_id }),
      },
    }),

  srByWeight: (year?: number, service_id?: number) =>
    axiosClient.get(DASHBOARD_ENDPOINTS.srByWeight, {
      params: {
        ...(year && { year }),
        ...(service_id && { service_id }),
      },
    }),

  srByStatus: (year?: number, service_id?: number) =>
    axiosClient.get(DASHBOARD_ENDPOINTS.srByStatus, {
      params: {
        ...(year && { year }),
        ...(service_id && { service_id }),
      },
    }),

  srByChannel: (year?: number, service_id?: number) =>
    axiosClient.get(DASHBOARD_ENDPOINTS.srByChannel, {
      params: {
        ...(year && { year }),
        ...(service_id && { service_id }),
      },
    }),

  projectByYear: (year?: number, service_id?: number) =>
    axiosClient.get(DASHBOARD_ENDPOINTS.ProjectsByYear, {
      params: {
        ...(year && { year }),
        ...(service_id && { service_id }),
      },
    }),

  AllByUser: (year?: number, user_id?: number, service_id?: number) =>
    axiosClient.get(DASHBOARD_ENDPOINTS.AllByUser, {
      params: {
        ...(year && { year }),
        ...(user_id && { user_id }),
        ...(service_id && { service_id }),
      },
    }),
};
