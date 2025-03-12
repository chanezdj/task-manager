import axiosClient from "@/api/axiosClient";

export const END_POINTS = {
  list: "/services",
  create: "/services",
  update: (id: number | string) => `/services/${id}`,
  delete: (id: number | string) => `/services/${id}`,
  show: (id: number | string) => `/services/${id}`,
};

export const ServiceApi = {
  list: () => axiosClient.get(END_POINTS.list),
  update: (id: number | string, data: object) =>
    axiosClient.put(END_POINTS.update(id), data),
  delete: (id: number | string) => axiosClient.delete(END_POINTS.delete(id)),
  show: (id: number | string) => axiosClient.get(END_POINTS.show(id)),
  create: (data: object) => axiosClient.post(END_POINTS.create, data),
};
