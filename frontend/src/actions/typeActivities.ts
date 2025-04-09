"use server";

import { weightsApi } from "@/api/endPoints/weights";
import { redirect } from "next/navigation";

// 📋 Liste des poids
export async function listWeightsAction() {
  try {
    const response = await weightsApi.list();
    return { success: true, data: response.data };
  } catch (error) {
    if (error.response?.status === 403) {
      redirect("/errors/403");
    }
    console.error("❌ Erreur lors de la récupération des poids :", error);
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la récupération des poids.",
    };
  }
}

// 🔍 Récupérer un poids par ID
export async function getWeightByIdAction(id: number | string) {
  try {
    const response = await weightsApi.show(id);
    return { success: true, data: response.data };
  } catch (error) {
    if (error.response?.status === 403) {
      redirect("/errors/403");
    }
    console.error(`❌ Erreur lors de la récupération du poids ${id} :`, error);
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la récupération du poids.",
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
    const response = await weightsApi.update(id, weightData);
    return { success: true, data: response.data };
  } catch (error) {
    if (error.response?.status === 403) {
      redirect("/errors/403");
    }
    console.error(`❌ Erreur lors de la mise à jour du poids ${id} :`, error);
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la mise à jour du poids.",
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
    const response = await weightsApi.create(weightData);
    return { success: true, data: response.data };
  } catch (error) {
    if (error.response?.status === 403) {
      redirect("/errors/403");
    }
    console.error("❌ Erreur lors de la création du poids :", error);
    return {
      success: false,
      error:
        error.response?.data?.message || "Erreur lors de la création du poids.",
    };
  }
}

// 🗑️ Supprimer un poids
export async function deleteWeightAction(id: number | string) {
  try {
    await weightsApi.delete(id);
    return { success: true };
  } catch (error) {
    if (error.response?.status === 403) {
      redirect("/errors/403");
    }
    console.error(`❌ Erreur lors de la suppression du poids ${id} :`, error);
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la suppression du poids.",
    };
  }
}
