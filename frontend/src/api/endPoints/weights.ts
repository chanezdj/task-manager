import axiosClient from "../axiosClient";

export const END_POINTS = {
  list: "/weights",
  create: "/weights",
  update: (id: string | number) => `/weights/${id}`,
  delete: (id: number | string) => `/weights/${id}`,
  show: (id: number | string) => `/weights/${id}`,
};
export const WeightsApi = {
  list: () => axiosClient.get(END_POINTS.list),
  create: (data: object) => axiosClient.post(END_POINTS.create, data),
  update: (id: number | string, data: object) =>
    axiosClient.put(END_POINTS.update(id), data),
  delete: (id: number | string) => axiosClient.delete(END_POINTS.delete(id)),
  show: (id: number | string) => axiosClient.get(END_POINTS.show(id)),
};
