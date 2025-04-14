"use server";

import { ServiceApi } from "@/api/endPoints/service";
import { redirect } from "next/navigation";

export async function listServiceAction() {
  try {
    const response = await ServiceApi.list();
    //console.log("service list", response.data);

    return { success: true, data: response.data };
  } catch (error) {
    //  console.error("❌ Erreur lors de la récupération des services :", error);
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
    const response = await ServiceApi.show(id);

    return { success: true, data: response.data };
  } catch (error) {
    if (error.response?.status === 403) {
      redirect("/errors/403"); // 🚀 Redirection vers la page 403
    }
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
  ServiceData: object
) {
  try {
    console.log(`✏️ Mise à jour de l'service ${id}...`);
    const response = await ServiceApi.update(id, ServiceData);
    // console.log("✅ service mis à jour :", response.data);
    return { success: true, data: response.data };
  } catch (error) {
    if (error.response?.status === 403) {
      redirect("/errors/403"); // 🚀 Redirection vers la page 403
    }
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
    // console.log("🆕 Création d'un service...");
    const response = await ServiceApi.create(serviceData);
    // console.log("✅ Service créé :", response.data);
    return { success: true, data: response.data };
  } catch (error) {
    if (error.response?.status === 403) {
      redirect("/errors/403"); // 🚀 Redirection vers la page 403
    }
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
    //console.log(`🗑️ Suppression de l'service ${id}...`);
    await ServiceApi.delete(id);
    //console.log("✅ service supprimé.");
    return { success: true };
  } catch (error) {
    if (error.response?.status === 403) {
      redirect("/errors/403"); // 🚀 Redirection vers la page 403
    }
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
