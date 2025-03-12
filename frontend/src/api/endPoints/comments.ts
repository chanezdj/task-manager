import axiosClient from "@/api/axiosClient";

export const END_POINTS = {
  list: (activityId: number | string) => `/comments/${activityId}`,
  create: "/comments",
  //   update: (id: number | string) => `/comments/${id}`,
  delete: (id: number | string) => `/comments/${id}`,
};

export const CommentApi = {
  list: (activityId: number | string) =>
    axiosClient.get(END_POINTS.list(activityId)),
  create: (data: object) => axiosClient.post(END_POINTS.create, data),
  //   update: (id: number | string, data: object) =>
  //     axiosClient.put(END_POINTS.update(id), data),
  delete: (id: number | string) => axiosClient.delete(END_POINTS.delete(id)),
};
