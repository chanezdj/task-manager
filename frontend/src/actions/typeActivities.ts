"use server";

import { typeActivityApi } from "@/api/endPoints/typeActivites";
import { redirect } from "next/navigation";
import { AxiosError } from "axios";
interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string[]>;
  [key: string]: unknown;
}
export async function listTypeActivities() {
  try {
    const response = await typeActivityApi.list();

    return { success: true, data: response.data.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error(
      "❌ Erreur lors de la récupération des TYPE ACTVITY :",
      error
    );

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des TYPE ACTVITY.",
    };
  }
}

// Récupérer un utilisateur par ID
export async function getTypeActivityByIdAction(id: number | string) {
  try {
    const response = await typeActivityApi.show(id);
    //console.log("activity id :", id, "response", response.data.data);
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error(
      "❌ Erreur lors de la récupération des TYPE ACTVITY :",
      error
    );

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des TYPE ACTVITY.",
    };
  }
}

export async function updateTypeActivityAction(
  id: number | string,
  userData: object
) {
  try {
    // console.log(`✏️ Mise à jour de l'TypeActivity ${id}...`);
    // console.log("data", userData);
    const response = await typeActivityApi.update(id, userData);
    //console.log("✅ TypeActivity mis à jour :", response.data);
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error(
      "❌ Erreur lors de la récupération des TYPE ACTVITY :",
      error
    );

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des TYPE ACTVITY.",
    };
  }
}
export async function createTypeActivityAction(TypeActivityData: {
  name: string;
}) {
  try {
    // console.log("🆕 Création d'un TypeActivity...", TypeActivityData);
    const response = await typeActivityApi.create(TypeActivityData);
    // console.log("✅ TypeActivity créé :", response.data);
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error(
      "❌ Erreur lors de la récupération des TYPE ACTVITY :",
      error
    );

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des TYPE ACTVITY.",
    };
  }
}

export async function deleteTypeActivityAction(id: number | string) {
  try {
    //console.log(`🗑️ Suppression de l'TypeActivity ${id}...`);
    await typeActivityApi.delete(id);
    //console.log("✅ TypeActivity supprimé.");
    return { success: true };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error(
      "❌ Erreur lors de la récupération des TYPE ACTVITY :",
      error
    );

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des TYPE ACTVITY.",
    };
  }
}
