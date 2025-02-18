import axiosClient from "@/api/axiosClient";

const API_BASE_URL = "http://djezzy-backend.test:8080/api";

export const END_POINTS = {
  login: `${API_BASE_URL}/login`,
  check: `${API_BASE_URL}/user`,
  refresh: `${API_BASE_URL}/refresh`,
  register: `${API_BASE_URL}/register`,
  logout: `${API_BASE_URL}/logout`,
};




export const authApi = {
  login: (data) => axiosClient.post(END_POINTS.login, data),
  register: (data) => axiosClient.post(END_POINTS.register, data),
  checkUser: () => axiosClient.get(END_POINTS.check), 
  refresh: (data) => axiosClient.post(END_POINTS.refresh, data), 
  logout: () => axiosClient.post(END_POINTS.logout),
};


