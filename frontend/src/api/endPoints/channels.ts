import axiosClient from "../axiosClient";

export const END_POINTS = {
  list: "/channels",
  create: "/channels",
  update: (id: number | string) => `/channels/${id}`,
  delete: (id: number | string) => `/channels/${id}`,
  show: (id: number | string) => `/channels/${id}`,
};

export const ChannelApi = {
  list: () => axiosClient.get(END_POINTS.list),
  create: (data: object) => axiosClient.post(END_POINTS.create, data),
  update: (id: number | string, data: object) =>
    axiosClient.put(END_POINTS.update(id), data),
  delete: (id: number | string) => axiosClient.delete(END_POINTS.delete(id)),
  show: (id: number | string) => axiosClient.get(END_POINTS.show(id)),
};
