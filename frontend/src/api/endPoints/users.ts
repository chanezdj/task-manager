
import { listPermissionsAction } from "@/actions/roles";
import axiosClient from "@/api/axiosClient";

export const END_POINTS = {
  list: "/users",
  
  update: (id: number | string) => `/users/${id}`,
  delete: (id: number | string) => `/users/${id}`,
  show: (id: number | string) => `/users/${id}`,
  listroles: "/roles",
  updaterole: (id: number | string) => `/roles/${id}`,
  deleterole: (id: number | string) => `/roles/${id}`,
  showrole: (id: number | string) => `/roles/${id}`,
  listPermissions: "/permissions",

};

export const UserApi = {
  list: () => axiosClient.get(END_POINTS.list),
  
  update: (id: number | string, data: object) => axiosClient.put(END_POINTS.update(id), data),
  delete: (id: number | string) => axiosClient.delete(END_POINTS.delete(id)),
  show: (id: number | string) => axiosClient.get(END_POINTS.show(id)),
  listroles: () => axiosClient.get(END_POINTS.listroles),
  updaterole: (id: number | string, data: object) => axiosClient.put(END_POINTS.updaterole(id), data),
  deleterole: (id: number | string) => axiosClient.delete(END_POINTS.deleterole(id)),
  showrole: (id: number | string) => axiosClient.get(END_POINTS.showrole(id)),
  listPermissions: () => axiosClient.get(END_POINTS.listPermissions),
};
