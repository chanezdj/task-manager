import axiosClient from "@/api/axiosClient";

export const END_POINTS = {
  login: "/login",
  check: "/user",
  refresh: "/refresh",
  register: "/register",
  logout: "/logout",
};

export const authApi = {
  login: (data) => axiosClient.post(END_POINTS.login, data),
  register: (data) => axiosClient.post(END_POINTS.register, data),
  checkUser: () => axiosClient.get(END_POINTS.check),
  refresh: (data) => axiosClient.post(END_POINTS.refresh, data),
  logout: () => axiosClient.post(END_POINTS.logout),
};
