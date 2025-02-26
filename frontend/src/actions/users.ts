"use server";

import { UserApi } from "@/api/endPoints/users";

export async function listUsersAction() {
  try {
    console.log("📋 Récupération de la liste des utilisateurs...");
    const response = await UserApi.list();
    console.log("✅ Liste des utilisateurs récupérée :", response.data);
    return { success: true, data: response.data };
  } catch (error) {
    console.error(
      "❌ Erreur lors de la récupération des utilisateurs :",
      error
    );
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des utilisateurs.",
    };
  }
}
// Récupérer un utilisateur par ID
export async function getUserByIdAction(id: number | string) {
  try {
    console.log(`🔍 Récupération de l'utilisateur avec ID ${id}...`);
    const response = await UserApi.show(id);
    console.log("✅ Utilisateur récupéré :", response.data);
    return { success: true, data: response.data };
  } catch (error) {
    console.error(
      `❌ Erreur lors de la récupération de l'utilisateur ${id} :`,
      error
    );
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la récupération de l'utilisateur.",
    };
  }
}

export async function listRolesAction() {
  try {
    console.log("📋 Récupération de la liste des roles...");
    const response = await UserApi.listroles();
    console.log("✅ Liste desrolesrécupérée :", response.data);
    return { success: true, data: response.data };
  } catch (error) {
    console.error(
      "❌ Erreur lors de la récupération des utilisateurs :",
      error
    );
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des utilisateurs.",
    };
  }
}

export async function updateUserAction(id: number | string, userData: object) {
  try {
    console.log(`✏️ Mise à jour de l'utilisateur ${id}...`);
    const response = await UserApi.update(id, userData);
    console.log("✅ Utilisateur mis à jour :", response.data);
    return { success: true, data: response.data };
  } catch (error) {
    console.error(
      `❌ Erreur lors de la mise à jour de l'utilisateur ${id} :`,
      error
    );
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la mise à jour de l'utilisateur.",
    };
  }
}

export async function deleteUserAction(id: number | string) {
  try {
    console.log(`🗑️ Suppression de l'utilisateur ${id}...`);
    await UserApi.delete(id);
    console.log("✅ Utilisateur supprimé.");
    return { success: true };
  } catch (error) {
    console.error(
      `❌ Erreur lors de la suppression de l'utilisateur ${id} :`,
      error
    );
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la suppression de l'utilisateur.",
    };
  }
}
