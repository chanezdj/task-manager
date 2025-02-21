import axios from "axios";
import { refreshToken } from "@/actions/auth";
import { cookies } from "next/headers";

const axiosClient = axios.create({
  baseURL: process.env.API_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Intercepteur pour rafraîchir le token en cas d'erreur 401
axiosClient.interceptors.response.use(
  (response) => response, // Si tout va bien, on retourne la réponse normalement
  async (error) => {
    if (error.response?.status === 401) {
        console.log("🔄 Token expiré, tentative de rafraîchissement...");
        const newToken = await refreshToken();

        if (newToken) {
            console.log("✅ Token rafraîchi, re-tentative de la requête...");
            setAuthToken(newToken);

            return axiosClient(error.config); // Re-tente la requête avec le nouveau token
        }
    }
    return Promise.reject(error);
  }
);

// Intercepteur pour rafraîchir le token en cas d'erreur 401
axiosClient.interceptors.request.use(
  async (config) => {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token.value}`;
    }
    return config;
  }, // Si tout va bien, on retourne la réponse normalement
  async (error) => {
    return Promise.reject(error);
  }
);

export function setAuthToken(token :string | null) {
  if (token) {
    axiosClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete axiosClient.defaults.headers.common["Authorization"];
  }
}

export default axiosClient;
