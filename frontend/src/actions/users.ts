"use server";

import { UserApi } from "@/api/endPoints/users";
import { redirect } from "next/navigation";
import { AxiosError } from "axios";
interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string[]>;
  [key: string]: unknown;
}
export async function listUsersAction(
  page?: number,
  perPage?: number,
  filters = {}
) {
  try {
    //console.log("selectd ", filters);
    const response = await UserApi.list(page, perPage, filters);

    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération des users :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message || "Erreur lors du chargement des users.",
    };
  }
}
export async function listNotificationsAction() {
  try {
    const response = await UserApi.listNotif();

    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération des users :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message || "Erreur lors du chargement des users.",
    };
  }
}
export async function markAsSeenAction(id: number | string) {
  try {
    await UserApi.markAsSeen(id);
    //console.log(`✅ Notification ${id} marquée comme lue.`);
    return { success: true };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération des users :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message || "Erreur lors du chargement des users.",
    };
  }
}
// Récupérer un utilisateur par ID
export async function getUserByIdAction(id: number | string) {
  try {
    const response = await UserApi.show(id);

    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération des users :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message || "Erreur lors du chargement des users.",
    };
  }
}

export async function listRolesAction() {
  try {
    const response = await UserApi.listroles();

    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération des users :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message || "Erreur lors du chargement des users.",
    };
  }
}

export async function updateUserAction(id: number | string, userData: object) {
  try {
    // Vérification des données avant l'envoi
    // if (!userData || Object.keys(userData).length === 0) {
    //   console.error("❌ userData est vide ou null :", userData);
    //   return { success: false, error: "Les données utilisateur sont vides." };
    // }

    // console.log(
    //   `✏️ Mise à jour de l'utilisateur ${id} avec les données :`,
    //   userData
    // );

    // Log avant l'envoi
    // console.log("🚀 Envoi de la requête de mise à jour...");

    const response = await UserApi.update(id, userData);

    // console.log("✅ Utilisateur mis à jour :", response.data);

    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération des users :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message || "Erreur lors du chargement des users.",
    };
  }
}

export async function deleteUserAction(id: number | string) {
  try {
    //console.log(`🗑️ Suppression de l'utilisateur ${id}...`);
    await UserApi.delete(id);
    //console.log("✅ Utilisateur supprimé.");
    return { success: true };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération des users :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message || "Erreur lors du chargement des users.",
    };
  }
}
