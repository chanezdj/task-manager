import axiosClient from "../axiosClient";

export const PRIORITIES_END_POINTS = {
  list: "/priorities",
  create: "/priorities",
  update: (id: number | string) => `/priorities/${id}`,
  delete: (id: number | string) => `/priorities/${id}`,
  show: (id: number | string) => `/priorities/${id}`,
};

export const PriorityApi = {
  list: () => axiosClient.get(PRIORITIES_END_POINTS.list),
  create: (data: object) =>
    axiosClient.post(PRIORITIES_END_POINTS.create, data),
  update: (id: number | string, data: object) =>
    axiosClient.put(PRIORITIES_END_POINTS.update(id), data),
  delete: (id: number | string) =>
    axiosClient.delete(PRIORITIES_END_POINTS.delete(id)),
  show: (id: number | string) =>
    axiosClient.get(PRIORITIES_END_POINTS.show(id)),
};
