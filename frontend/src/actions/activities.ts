"use server";

import { ActivityApi } from "@/api/endPoints/activities";
import { redirect } from "next/navigation";
import { AxiosError } from "axios";
import { ActivityData } from "@/app/(authenticated)/activities/model";
interface ApiErrorResponse {
  message: string;
  [key: string]: unknown; // facultatif pour plus de flexibilité
}

export async function listActivitiesAction(
  page?: number,
  perPage?: number,
  serviceId?: number,
  filters = {}
) {
  try {
    const response = await ActivityApi.list(page, perPage, serviceId, filters);
    return { success: true, data: response.data };
  } catch (error) {
    const axiosError = error as AxiosError<ApiErrorResponse>;
    if (axiosError.response?.status === 403) {
      redirect("/errors/403");
    }
    console.error("❌ Erreur lors de la récupération des activités :", error);
    return {
      success: false,
      error:
        axiosError.response?.data?.message ||
        "Erreur lors du chargement des activités.",
    };
  }
}

export async function getActivityByIdAction(id: number | string) {
  try {
    const response = await ActivityApi.show(id);
    return { success: true, data: response.data };
  } catch (error) {
    const axiosError = error as AxiosError<ApiErrorResponse>;
    if (axiosError.response?.status === 403) {
      redirect("/errors/403");
    }
    console.error(
      `❌ Erreur lors de la récupération de l'activité ${id} :`,
      error
    );
    return {
      success: false,
      error:
        axiosError.response?.data?.message ||
        "Erreur lors de la récupération de l'activité.",
    };
  }
}

export async function updateActivityAction(
  id: number | string,
  activityData: object
) {
  try {
    const response = await ActivityApi.update(id, activityData);
    return { success: true, data: response.data };
  } catch (error) {
    const axiosError = error as AxiosError<ApiErrorResponse>;
    if (axiosError.response?.status === 403) {
      redirect("/errors/403");
    }
    console.error(
      `❌ Erreur lors de la mise à jour de l'activité ${id} :`,
      error
    );
    return { success: false, message: "Erreur inattendue." };
  }
}

export async function deleteActivityAction(id: number | string) {
  try {
    await ActivityApi.delete(id);
    return { success: true };
  } catch (error) {
    const axiosError = error as AxiosError<ApiErrorResponse>;
    if (axiosError.response?.status === 403) {
      redirect("/errors/403");
    }
    console.error(
      `❌ Erreur lors de la suppression de l'activité ${id} :`,
      error
    );
    return {
      success: false,
      error:
        axiosError.response?.data?.message ||
        "Erreur lors de la suppression de l'activité.",
    };
  }
}

export async function createActivityAction(ActivityData: ActivityData) {
  try {
    const response = await ActivityApi.create(ActivityData);
    return { success: true, data: response.data };
  } catch (error) {
    const axiosError = error as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la création du Activity :", error);
    return {
      success: false,
      error:
        axiosError.response?.data?.message ||
        "Erreur lors de la création du Activity.",
    };
  }
}
