import axiosClient from "@/api/axiosClient";

export const END_POINTS = {
  list: "/users",
  listNotif: "/user/notifications",
  update: (id: number | string) => `/users/${id}`,

  delete: (id: number | string) => `/users/${id}`,

  show: (id: number | string) => `/users/${id}`,
  create: "/users",

  listroles: "/roles",
  updaterole: (id: number | string) => `/roles/${id}`,
  deleterole: (id: number | string) => `/roles/${id}`,
  showrole: (id: number | string) => `/roles/${id}`,
  listPermissions: "/permissions",
  createrole: "/roles",
  markAsSeen: (id: number | string) => `/notifications/seen/${id}`,
};

export const UserApi = {
  markAsSeen: (id: number | string) =>
    axiosClient.post(END_POINTS.markAsSeen(id)),
  listNotif: () => axiosClient.get(END_POINTS.listNotif),

  list: (page?: number, perPage?: number, filters = {}) =>
    axiosClient.get(END_POINTS.list, {
      params: {
        ...(page !== null ? { page } : {}),
        ...(perPage !== null ? { per_page: perPage } : {}),
        ...filters,
      },
    }),
  create: (data: object) => axiosClient.post(END_POINTS.create, data),

  update: (id: number | string, data: object) =>
    axiosClient.put(END_POINTS.update(id), data),

  delete: (id: number | string) => axiosClient.delete(END_POINTS.delete(id)),

  show: (id: number | string) => axiosClient.get(END_POINTS.show(id)),

  listroles: () => axiosClient.get(END_POINTS.listroles),
  createrole: (data: object) => axiosClient.post(END_POINTS.createrole, data),
  updaterole: (id: number | string, data: object) =>
    axiosClient.put(END_POINTS.updaterole(id), data),
  deleterole: (id: number | string) =>
    axiosClient.delete(END_POINTS.deleterole(id)),
  showrole: (id: number | string) => axiosClient.get(END_POINTS.showrole(id)),
  listPermissions: () => axiosClient.get(END_POINTS.listPermissions),
};
