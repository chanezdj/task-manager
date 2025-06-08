"use server";

import { cookies } from "next/headers";
import { AxiosError } from "axios";
import { redirect } from "next/navigation";

import { setAuthToken } from "@/api/axiosClient";
import { authApi } from "@/api/endPoints/auth";
import { SignUpFormInputs } from "@/app/(unauthenticated)/register/model";

interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string[]>;
  [key: string]: unknown;
}

interface UserProfileData {
  service_id?: number;
  [key: string]: unknown;
}

export interface UserSession {
  id: number;
  registration_number: string;
  firstname: string;
  lastname: string;
  position: string;
  service_id: number;
  email: string;
  permissions: string[];
  roles: {
    id: number;
    name: string;
  }[];
  service?: {
    id: number;
    name: string;
  };
}

export async function loginAction(email: string, password: string) {
  try {
    const response = await authApi.login({ email, password });
    const { access_token, refresh_token } = response.data.data.token;

    if (access_token && refresh_token) {
      const cookieStore = await cookies();
      cookieStore.set("auth_token", access_token, {
        httpOnly: true,
        secure: true,
        path: "/",
        maxAge: 60 * 60,
      });

      cookieStore.set("refresh_token", refresh_token, {
        httpOnly: true,
        secure: true,
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });

      setAuthToken(access_token);
      return { success: true };
    }

    return { success: false, error: "Token not received" };
  } catch (error) {
    const axiosError = error as AxiosError<ApiErrorResponse>;

    if (axiosError.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error: axiosError.response?.data?.message || "Une erreur est survenue",
    };
  }
}

export async function registerAction(data: SignUpFormInputs) {
  try {
    const response = await authApi.register({
      registration_number: data.registration_number,
      firstname: data.firstname,
      lastname: data.lastname,
      position: data.position,
      service_id: data.service_id,
      email: data.email,
      password: data.password,
    });

    const { access_token, refresh_token } = response.data.data.token;

    if (access_token && refresh_token) {
      const cookieStore = await cookies();
      cookieStore.set("auth_token", access_token, {
        httpOnly: true,
        secure: true,
        path: "/",
        maxAge: 60 * 60,
      });

      cookieStore.set("refresh_token", refresh_token, {
        httpOnly: true,
        secure: true,
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });

      setAuthToken(access_token);
      return { success: true };
    }

    return { success: false, error: "Token not received" };
  } catch (error) {
    const axiosError = error as AxiosError<ApiErrorResponse>;

    if (axiosError.response?.status === 403) {
      redirect("/errors/403");
    }

    if (axiosError.response?.data?.errors) {
      const detailedErrors = Object.values(axiosError.response.data.errors)
        .flat()
        .join(" | ");
      return { success: false, error: detailedErrors };
    }

    return {
      success: false,
      error: axiosError.response?.data?.message || "Erreur inconnue du serveur",
    };
  }
}

export async function checkSession(): Promise<UserSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token");

  if (!token) {
    return await refreshAndRetry();
  }

  try {
    const response = await authApi.checkUser();
    return response.data as UserSession;
  } catch (error) {
    const axiosError = error as AxiosError<ApiErrorResponse>;
    if (axiosError.response?.status === 401) {
      return await refreshAndRetry();
    }
    return null;
  }
}

export async function refreshToken(): Promise<string | null> {
  const cookieStore = await cookies();
  const refresh_token = cookieStore.get("refresh_token");

  if (!refresh_token) return null;

  try {
    const response = await authApi.refresh({
      refresh_token: refresh_token.value,
    });
    const { access_token, refresh_token: newRefreshToken } = response.data.data;

    if (access_token && newRefreshToken) {
      cookieStore.set("auth_token", access_token, {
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

      setAuthToken(access_token);
      return access_token;
    }
    return null;
  } catch (error) {
    console.error("Erreur de rafraîchissement du token", error);
    return null;
  }
}

export async function UpdateProfileAction(
  userData: UserProfileData
): Promise<{ success: boolean; data?: unknown } | void> {
  try {
    const response = await authApi.profile(userData);
    return { success: true, data: response.data };
  } catch (error) {
    const axiosError = error as AxiosError<ApiErrorResponse>;
    console.error(
      "Détails de la réponse d'erreur :",
      axiosError.response?.data
    );

    if (axiosError.response?.status === 403) {
      redirect("/errors/403");
    }
  }
}

async function refreshAndRetry(): Promise<UserSession | null> {
  const newToken = await refreshToken();
  if (newToken) {
    return await checkSession();
  }

  const cookieStore = await cookies();
  cookieStore.delete("auth_token");
  cookieStore.delete("refresh_token");
  return null;
}

export async function logoutAction() {
  try {
    await authApi.logout();
  } catch (error) {
    const axiosError = error as AxiosError<ApiErrorResponse>;
    console.error("Erreur lors de la déconnexion:", axiosError.message);
  }

  const cookieStore = await cookies();
  cookieStore.delete("auth_token");
  cookieStore.delete("refresh_token");
  setAuthToken(null);
}
