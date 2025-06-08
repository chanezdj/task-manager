"use server";

import { StatusApi } from "@/api/endPoints/statuses";
import { AxiosError } from "axios";
interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string[]>;
  [key: string]: unknown;
}
export async function listStatusAction() {
  try {
    const response = await StatusApi.list();
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération des STATUES :", error);

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des STATUES.",
    };
  }
}

export async function getStatusByIdAction(id: number | string) {
  try {
    const response = await StatusApi.show(id);
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération des STATUES :", error);

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des STATUES.",
    };
  }
}

export async function updateStatusAction(
  id: number | string,
  statusData: object
) {
  try {
    //console.log(`✏️ Mise à jour du statut ${id}...`, statusData);
    const response = await StatusApi.update(id, statusData);
    //console.log("✅ Statut mis à jour :", response.data);
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération des STATUES :", error);

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des STATUES.",
    };
  }
}

export async function createStatusAction(statusData: { name: string }) {
  try {
    //console.log("🆕 Création d'un statut...");
    const response = await StatusApi.create(statusData);
    //console.log("✅ Statut créé :", response.data);
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération des STATUES :", error);

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des STATUES.",
    };
  }
}
export async function deleteStatusAction(id: number | string) {
  try {
    //console.log(`🗑️ Suppression du statut ${id}...`);
    await StatusApi.delete(id);
    //console.log("✅ Statut supprimé.");
    return { success: true };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération des STATUES :", error);
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des STATUES.",
    };
  }
}
