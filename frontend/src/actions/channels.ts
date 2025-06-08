"use server";

import { ChannelApi } from "@/api/endPoints/channels";
import { AxiosError } from "axios";
import { redirect } from "next/navigation";

interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string[]>;
  [key: string]: unknown;
}

interface ChannelData {
  name: string;
  [key: string]: unknown;
}

export async function listChannelAction() {
  try {
    const response = await ChannelApi.list();
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération des canaux :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des canaux.",
    };
  }
}

export async function getChannelByIdAction(id: number | string) {
  try {
    const response = await ChannelApi.show(id);
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error(`❌ Erreur lors de la récupération du canal ${id} :`, error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la récupération du canal.",
    };
  }
}

export async function updateChannelAction(
  id: number | string,
  channelData: ChannelData
) {
  try {
    //console.log(`✏️ Mise à jour du canal ${id}...`);
    const response = await ChannelApi.update(id, channelData);
    //console.log("✅ Canal mis à jour :", response.data);
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error(`❌ Erreur lors de la mise à jour du canal ${id} :`, error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la mise à jour du canal.",
    };
  }
}

export async function createChannelAction(channelData: ChannelData) {
  try {
    //console.log("🆕 Création d'un canal...");
    const response = await ChannelApi.create(channelData);
    //console.log("✅ Canal créé :", response.data);
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la création du canal :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message || "Erreur lors de la création du canal.",
    };
  }
}

export async function deleteChannelAction(id: number | string) {
  try {
    //console.log(`🗑️ Suppression du canal ${id}...`);
    await ChannelApi.delete(id);
    //console.log("✅ Canal supprimé.");
    return { success: true };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error(`❌ Erreur lors de la suppression du canal ${id} :`, error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la suppression du canal.",
    };
  }
}
