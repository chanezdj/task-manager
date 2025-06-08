"use server";

import { ServiceApi } from "@/api/endPoints/service";
import { redirect } from "next/navigation";
import { AxiosError } from "axios";
interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string[]>;
  [key: string]: unknown;
}
export async function listServiceAction() {
  try {
    const response = await ServiceApi.list();
    //console.log("service list", response.data);

    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération DES SERVICES :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement DES SERVICES.",
    };
  }
}
// Récupérer un utilisateur par ID
export async function getServiceByIdAction(id: number | string) {
  try {
    const response = await ServiceApi.show(id);

    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération DES SERVICES :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement DES SERVICES.",
    };
  }
}

export async function updateServiceAction(
  id: number | string,
  ServiceData: object
) {
  try {
    //console.log(`✏️ Mise à jour de l'service ${id}...`);
    const response = await ServiceApi.update(id, ServiceData);
    // console.log("✅ service mis à jour :", response.data);
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération DES SERVICES :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement DES SERVICES.",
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
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération DES SERVICES :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement DES SERVICES.",
    };
  }
}

export async function deleteServiceAction(id: number | string) {
  try {
    //console.log(`🗑️ Suppression de l'service ${id}...`);
    await ServiceApi.delete(id);
    //console.log("✅ service supprimé.");
    return { success: true };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération DES SERVICES :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement DES SERVICES.",
    };
  }
}
