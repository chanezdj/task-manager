"use server";

import { WeightsApi } from "@/api/endPoints/weights";
import { redirect } from "next/navigation";
import { AxiosError } from "axios";
interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string[]>;
  [key: string]: unknown;
}
// 📋 Liste des poids
export async function listWeightsAction() {
  try {
    const response = await WeightsApi.list();
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération desPOIDS :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message || "Erreur lors du chargement desPOIDS.",
    };
  }
}

// 🔍 Récupérer un poids par ID
export async function getWeightByIdAction(id: number | string) {
  try {
    const response = await WeightsApi.show(id);
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération desPOIDS :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message || "Erreur lors du chargement desPOIDS.",
    };
  }
}

// ✏️ Mettre à jour un poids
export async function updateWeightAction(
  id: number | string,
  weightData: {
    name: string;
    color: string;
    from: number;
    to: number;
  }
) {
  try {
    const response = await WeightsApi.update(id, weightData);
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération desPOIDS :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message || "Erreur lors du chargement desPOIDS.",
    };
  }
}

// 🆕 Créer un nouveau poids
export async function createWeightAction(weightData: {
  name: string;
  color: string;
  from: number;
  to: number;
}) {
  try {
    const response = await WeightsApi.create(weightData);
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération desPOIDS :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message || "Erreur lors du chargement desPOIDS.",
    };
  }
}

// 🗑️ Supprimer un poids
export async function deleteWeightAction(id: number | string) {
  try {
    await WeightsApi.delete(id);
    return { success: true };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération desPOIDS :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message || "Erreur lors du chargement desPOIDS.",
    };
  }
}
