import axiosClient from "@/api/axiosClient";

export const END_POINTS = {
  list: (activityId: number | string) => `/comments/${activityId}`,
  create: "/comments",
  delete: (id: number | string) => `/comments/${id}`,
};

export const CommentApi = {
  list: (activityId: number | string) =>
    axiosClient.get(END_POINTS.list(activityId)),

  create: (data: object) =>
    axiosClient.post(END_POINTS.create, data, {
      headers: { "Content-Type": "multipart/form-data" }, // ✅ Ajout des headers ici
    }),

  delete: (id: number | string) => axiosClient.delete(END_POINTS.delete(id)),
};
