"use server";

import { PriorityApi } from "@/api/endPoints/priorities";
import { AxiosError } from "axios";
interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string[]>;
  [key: string]: unknown;
}
export async function listPriorityAction() {
  try {
    const response = await PriorityApi.list();
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération PRIORITIES :", error);

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement PRIORITIES.",
    };
  }
}

export async function getPriorityByIdAction(id: number | string) {
  try {
    const response = await PriorityApi.show(id);
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération PRIORITIES :", error);

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement PRIORITIES.",
    };
  }
}

export async function updatePriorityAction(
  id: number | string,
  priorityData: object
) {
  try {
    console.log(`✏️ Mise à jour de la priorité ${id}...`);
    const response = await PriorityApi.update(id, priorityData);
    console.log("✅ Priorité mise à jour :", response.data);
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération PRIORITIES :", error);

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement PRIORITIES.",
    };
  }
}

export async function createPriorityAction(priorityData: { name: string }) {
  try {
    //console.log("🆕 Création d'une priorité...");
    const response = await PriorityApi.create(priorityData);
    //console.log("✅ Priorité créée :", response.data);
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération PRIORITIES :", error);

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement PRIORITIES.",
    };
  }
}

export async function deletePriorityAction(id: number | string) {
  try {
    //console.log(`🗑️ Suppression de la priorité ${id}...`);
    await PriorityApi.delete(id);
    //console.log("✅ Priorité supprimée.");
    return { success: true };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération PRIORITIES :", error);

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement PRIORITIES.",
    };
  }
}
