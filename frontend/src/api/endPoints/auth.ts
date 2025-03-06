import axiosClient from "@/api/axiosClient";

export const END_POINTS = {
  login: "/login",
  check: "/me",
  refresh: "/refresh",
  register: "/register",
  logout: "/logout",
  profile: "/profile",
};

export const authApi = {
  login: (data) => axiosClient.post(END_POINTS.login, data),
  register: (data) => axiosClient.post(END_POINTS.register, data),
  checkUser: () => axiosClient.get(END_POINTS.check),
  refresh: (data) => axiosClient.post(END_POINTS.refresh, data),
  logout: () => axiosClient.post(END_POINTS.logout),
  profile: (data) => axiosClient.put(END_POINTS.profile, data),
};
