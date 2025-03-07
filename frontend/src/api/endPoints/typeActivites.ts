import axiosClient from "@/api/axiosClient";

export const END_POINTS = {
  list: "/type-activities",
  create: "/type-activities",
  update: (id: number | string) => `/type-activities/${id}`,
  delete: (id: number | string) => `/type-activities/${id}`,
  show: (id: number | string) => `/type-activities/${id}`,
};

export const typeActivityApi = {
  list: () => axiosClient.get(END_POINTS.list),
  update: (id: number | string, data: object) =>
    axiosClient.put(END_POINTS.update(id), data),
  delete: (id: number | string) => axiosClient.delete(END_POINTS.delete(id)),
  show: (id: number | string) => axiosClient.get(END_POINTS.show(id)),
  create: (data: object) => axiosClient.post(END_POINTS.create, data),
};
