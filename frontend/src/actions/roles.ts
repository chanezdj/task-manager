"use server";

import { UserApi } from "@/api/endPoints/users";

export async function listRolesAction() {
  try {
    //console.log("📋 Récupération de la liste des roles...");
    const response = await UserApi.listroles();
    // console.log("✅ Liste des utilisateurs récupérée :", response.data);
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
export async function getRoleByIdAction(id: number | string) {
  try {
    console.log(`🔍 Récupération de l'utilisateur avec ID ${id}...`);
    const response = await UserApi.showrole(id);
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

export async function listPermissionsAction() {
  try {
    console.log("📋 Récupération de la liste des permissio,s...");
    const response = await UserApi.listPermissions();
    console.log("✅ Liste des permissions récupérée :", response.data);
    return { success: true, data: response.data };
  } catch (error) {
    console.error("❌ Erreur lors de la récupération despermissions :", error);
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des utilisateurs.",
    };
  }
}

export async function updateRoleAction(id: number | string, userData: object) {
  try {
    console.log(`✏️ Mise à jour de l'utilisateur ${id}...`);
    const response = await UserApi.updaterole(id, userData);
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
export async function createRoleAction(RoleData: {
  name: string;
  permissions?: number[];
}) {
  try {
    console.log("🆕 Création d'un Role avec les données :", RoleData);
    const response = await UserApi.createrole(RoleData);
    console.log("✅ Role créé :", response.data);
    return { success: true, data: response.data };
  } catch (error) {
    console.error("❌ Erreur lors de la création du Role :", error);
    return {
      success: false,
      error:
        error.response?.data?.message || "Erreur lors de la création du Role.",
    };
  }
}

export async function deleteRoleAction(id: number | string) {
  try {
    console.log(`🗑️ Suppression de l'utilisateur ${id}...`);
    await UserApi.deleterole(id);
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
