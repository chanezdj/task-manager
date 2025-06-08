"use server";

import { TaskApi } from "@/api/endPoints/tasks";
import { AxiosError } from "axios";
import { redirect } from "next/navigation";
interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string[]>;
  [key: string]: unknown;
}
export async function listTaskAction(
  filters?: Record<string, string>,
  activityId?: number | string,
  page = null,
  perPage = null
) {
  try {
    //console.log("📡 Appel API avec :", { filters, activityId, page, perPage });

    const response = await TaskApi.list(filters, activityId, page, perPage);
    //console.log("tasks list ", response.data);
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération des canaux :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des canaux.",
    };
  }
}

export async function getTaskByIdAction(id: number | string) {
  try {
    // console.log("apel get ");
    const response = await TaskApi.show(id);
    return { success: true, data: response.data.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération des canaux :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des canaux.",
    };
  }
}

export async function updateTaskAction(id: number | string, taskData: object) {
  try {
    //console.log(`✏️ Mise à jour de la tâche ${id}...`, taskData);
    const response = await TaskApi.update(id, taskData);
    // console.log("✅ Tâche mise à jour :", response.data);
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération des canaux :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des canaux.",
    };
  }
}

export async function createTaskAction(taskData: object) {
  try {
    //console.log("🆕 Création d'une tâche...");
    const response = await TaskApi.create(taskData);
    //console.log("✅ Tâche créée :", response.data);
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération des canaux :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des canaux.",
    };
  }
}

export async function deleteTaskAction(id: number | string) {
  try {
    //console.log(`🗑️ Suppression de la tâche ${id}...`);
    await TaskApi.delete(id);
    //console.log("✅ Tâche supprimée.");
    return { success: true };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération des canaux :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des canaux.",
    };
  }
}
