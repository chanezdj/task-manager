"use server";

import { UserApi } from "@/api/endPoints/service";

export async function listServiceAction() {
  try {
    console.log("📋 Récupération de la liste des services...");
    const response = await UserApi.list();
    console.log("✅ Liste des services récupérée :", response.data);
    return { success: true, data: response.data };
  } catch (error) {
    console.error("❌ Erreur lors de la récupération des services :", error);
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des services.",
    };
  }
}
// Récupérer un utilisateur par ID
export async function getServiceByIdAction(id: number | string) {
  try {
    console.log(`🔍 Récupération de l'service avec ID ${id}...`);
    const response = await UserApi.show(id);
    console.log("✅ service récupéré :", response.data);
    return { success: true, data: response.data };
  } catch (error) {
    console.error(
      `❌ Erreur lors de la récupération de l'service ${id} :`,
      error
    );
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la récupération de l'service.",
    };
  }
}

export async function updateServiceAction(
  id: number | string,
  userData: object
) {
  try {
    console.log(`✏️ Mise à jour de l'service ${id}...`);
    const response = await UserApi.update(id, userData);
    console.log("✅ service mis à jour :", response.data);
    return { success: true, data: response.data };
  } catch (error) {
    console.error(
      `❌ Erreur lors de la mise à jour de l'service ${id} :`,
      error
    );
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la mise à jour de l'service.",
    };
  }
}
export async function createServiceAction(serviceData: {
  name: string;
  users?: number[];
}) {
  try {
    console.log("🆕 Création d'un service...");
    const response = await UserApi.create(serviceData);
    console.log("✅ Service créé :", response.data);
    return { success: true, data: response.data };
  } catch (error) {
    console.error("❌ Erreur lors de la création du service :", error);
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la création du service.",
    };
  }
}

export async function deleteServiceAction(id: number | string) {
  try {
    console.log(`🗑️ Suppression de l'service ${id}...`);
    await UserApi.delete(id);
    console.log("✅ service supprimé.");
    return { success: true };
  } catch (error) {
    console.error(
      `❌ Erreur lors de la suppression de l'service ${id} :`,
      error
    );
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la suppression de l'service.",
    };
  }
}
