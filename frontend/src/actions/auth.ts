"use server";

import { cookies } from "next/headers";

import { setAuthToken } from "@/api/axiosClient";
import { authApi } from "@/api/endPoints/auth";
import { SignUpFormInputs } from "@/app/(unauthenticated)/register/model";

export async function loginAction(email: string, password: string) {
  try {
    //console.log("je suis dans login action ");
    const response = await authApi.login({ email, password });
    //console.log("appel api");

    const accessToken = response.data.data.token.access_token;
    const refreshToken = response.data.data.token.refresh_token;
    console.log("accessToken", accessToken);

    if (accessToken && refreshToken) {
      const cookieStore = await cookies();
      cookieStore.set("auth_token", accessToken, {
        httpOnly: true,
        secure: true,
        path: "/",
        maxAge: 60 * 60, // 1 heure
      });

      cookieStore.set("refresh_token", refreshToken, {
        httpOnly: true,
        secure: true,
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 7 jours
      });

      setAuthToken(accessToken);

      return { success: true };
    }

    return { success: false, error: "Token not received" };
  } catch (error: unknown) {
    let errorMessage = "Une erreur est survenue.";

    if (error instanceof Error) {
      errorMessage = error.message;
    }

    if (typeof error === "object" && error !== null && "response" in error) {
      const axiosError = error as {
        response?: { data?: { message?: string } };
      };
      errorMessage = axiosError.response?.data?.message || errorMessage;
    }

    return { success: false, error: errorMessage };
  }
}
//

export async function registerAction(data: SignUpFormInputs) {
  try {
    console.log(" data register action: ", data);
    const response = await authApi.register({
      registration_number: data.registration_number,
      firstname: data.firstname,
      lastname: data.lastname,
      position: data.position,
      service_id: data.service_id,
      email: data.email,
      password: data.password,
    });
    console.log("response: ", response);

    const accessToken = response.data.data.token.access_token;
    const refreshToken = response.data.data.token.refresh_token;

    if (accessToken && refreshToken) {
      const cookieStore = await cookies();
      cookieStore.set("auth_token", accessToken, {
        httpOnly: true,
        secure: true,
        path: "/",
        maxAge: 60 * 60, // 1 heure
      });

      cookieStore.set("refresh_token", refreshToken, {
        httpOnly: true,
        secure: true,
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 7 jours
      });

      setAuthToken(accessToken);

      return { success: true };
    }

    return { success: false, error: "Token not received" };
  } catch (error: unknown) {
    let errorMessage = "Une erreur est survenue.";

    if (error instanceof Error) {
      errorMessage = error.message;
    }

    if (typeof error === "object" && error !== null && "response" in error) {
      const axiosError = error as {
        response?: {
          data?: { message?: string; errors?: Record<string, string[]> };
        };
      };
      const { data } = axiosError.response || {};

      if (data?.errors) {
        // Extraire toutes les erreurs sous forme de liste
        const detailedErrors = Object.values(data.errors).flat().join(" | ");
        return { success: false, error: detailedErrors };
      }

      return {
        success: false,
        error: data?.message || "Erreur inconnue du serveur.",
      };
    }

    return { success: false, error: errorMessage };
  }
}
export async function checkSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token");

  if (!token) {
    return await refreshAndRetry();
  }

  try {
    const response = await authApi.checkUser();
    return response.data;
  } catch (error) {
    if (error.response?.status === 401) {
      return await refreshAndRetry();
    }
    return null;
  }
}

export async function refreshToken() {
  const cookieStore = await cookies();
  const refresh_token = cookieStore.get("refresh_token");

  if (!refresh_token) return null;

  try {
    const response = await authApi.refresh({
      refresh_token: refresh_token.value,
    });
    const newAccessToken = response.data.data.access_token;
    const newRefreshToken = response.data.data.refresh_token;

    if (newAccessToken && newRefreshToken) {
      cookieStore.set("auth_token", newAccessToken, {
        httpOnly: true,
        secure: true,
        path: "/",
        maxAge: 60 * 60,
      });

      cookieStore.set("refresh_token", newRefreshToken, {
        httpOnly: true,
        secure: true,
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });

      setAuthToken(newAccessToken);

      return newAccessToken;
    }
  } catch (error) {
    console.error("Erreur de rafraîchissement du token", error);

    return null;
  }
}
export async function UpdateProfileAction(userData: object) {
  try {
    console.log("Type de service_id :", typeof userData.service_id);
    console.log("donner envoye : ", userData);
    const response = await authApi.profile(userData);

    return { success: true, data: response.data };
  } catch (error) {
    if (error.response) {
      console.error("Détails de la réponse d'erreur :", error.response.data);
    }
  }
}

async function refreshAndRetry() {
  const newToken = await refreshToken();
  if (newToken) {
    return await checkSession(); // On relance checkSession après refresh réussi
  }
  const cookieStore = await cookies();
  cookieStore.delete("auth_token");
  cookieStore.delete("refresh_token");

  return null; // Refresh a échoué, donc session invalide
}

export async function logoutAction() {
  try {
    await authApi.logout();
  } catch (error) {
    console.error("Erreur lors de la déconnexion:", error);
  }
  const cookieStore = await cookies();
  cookieStore.delete("auth_token");
  cookieStore.delete("refresh_token");
  setAuthToken(null);
}
