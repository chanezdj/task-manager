import axiosClient from "../axiosClient";

export const _POINTS = {
  list: "/statuses",
  create: "/statuses",
  update: (id: number | string) => `/statuses/${id}`,
  delete: (id: number | string) => `/statuses/${id}`,
  show: (id: number | string) => `/statuses/${id}`,
};

export const StatusApi = {
  list: () => axiosClient.get(_POINTS.list),
  create: (data: object) => axiosClient.post(_POINTS.create, data),
  update: (id: number | string, data: object) =>
    axiosClient.put(_POINTS.update(id), data),
  delete: (id: number | string) => axiosClient.delete(_POINTS.delete(id)),
  show: (id: number | string) => axiosClient.get(_POINTS.show(id)),
};
