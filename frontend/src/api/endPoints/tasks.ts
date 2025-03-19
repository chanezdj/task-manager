import axiosClient from "@/api/axiosClient";

export const END_POINTS = {
  list: "/tasks",
  create: "/tasks",
  update: (id: number | string) => `/tasks/${id}`,
  delete: (id: number | string) => `/tasks/${id}`,
  show: (id: number | string) => `/tasks/${id}`,
};

export const TaskApi = {
  list: (filters?: object, activityId?: number | string) => {
    const params = activityId ? { activity_id: activityId } : filters || {};

    return axiosClient.get(END_POINTS.list, { params });
  },
  create: (data: object) => axiosClient.post(END_POINTS.create, data),
  update: (id: number | string, data: object) =>
    axiosClient.put(END_POINTS.update(id), data),
  delete: (id: number | string) => axiosClient.delete(END_POINTS.delete(id)),
  show: (id: number | string) => axiosClient.get(END_POINTS.show(id)),
};
