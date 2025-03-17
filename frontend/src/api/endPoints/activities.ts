import axiosClient from "@/api/axiosClient";

export const END_POINTS = {
  list: "/activities",
  create: "/activities",
  update: (id: number | string) => `/activities/${id}`,
  delete: (id: number | string) => `/activities/${id}`,
  show: (id: number | string) => `/activities/${id}`,
};

export const ActivityApi = {
  list: (serviceId?: number) =>
    axiosClient.get(END_POINTS.list, {
      params: serviceId ? { serviceId } : {},
    }),
  create: (data: object) => axiosClient.post(END_POINTS.create, data),
  update: (id: number | string, data: object) =>
    axiosClient.put(END_POINTS.update(id), data),
  delete: (id: number | string) => axiosClient.delete(END_POINTS.delete(id)),
  show: (id: number | string) => axiosClient.get(END_POINTS.show(id)),
};
