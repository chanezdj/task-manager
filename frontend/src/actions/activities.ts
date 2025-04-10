"use server";

import { ActivityApi } from "@/api/endPoints/activities";
import { redirect } from "next/navigation";

export async function listActivitiesAction(
  page = null,
  perPage = null,
  serviceId?: number,
  filters = {}
) {
  try {
    console.log(page, perPage, serviceId, filters);
    const response = await ActivityApi.list(page, perPage, serviceId, filters);

    return { success: true, data: response.data };
  } catch (error) {
    if (error.response?.status === 403) {
      redirect("/errors/403");
    }
    console.error("❌ Erreur lors de la récupération des activités :", error);
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des activités.",
    };
  }
}

export async function getActivityByIdAction(id: number | string) {
  try {
    const response = await ActivityApi.show(id);
    //console.log("actvid :", id, "resonse", response.data.data);
    return { success: true, data: response.data };
  } catch (error) {
    if (error.response?.status === 403) {
      redirect("/errors/403");
    }
    console.error(
      `❌ Erreur lors de la récupération de l'activité ${id} :`,
      error
    );
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la récupération de l'activité.",
    };
  }
}

export async function updateActivityAction(
  id: number | string,
  activityData: object
) {
  try {
    //console.log("data :", activityData);

    const response = await ActivityApi.update(id, activityData);
    console.log("data :", activityData, "reposne", response);
    return { success: true, data: response.data };
  } catch (error) {
    if (error.response?.status === 403) {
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
    //console.log(`🗑️ Suppression de l'activité ${id}...`);
    await ActivityApi.delete(id);
    //console.log("✅ Activité supprimée.");
    return { success: true };
  } catch (error) {
    if (error.response?.status === 403) {
      redirect("/errors/403");
    }
    console.error(
      `❌ Erreur lors de la suppression de l'activité ${id} :`,
      error
    );
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la suppression de l'activité.",
    };
  }
}
export async function createActivityAction(ActivityData: { name: string }) {
  try {
    console.log("🆕 Création d'un Activity avec les données :", ActivityData);
    const response = await ActivityApi.create(ActivityData);
    console.log("✅ Activity créé :", response.data);
    return { success: true, data: response.data };
  } catch (error) {
    console.error("❌ Erreur lors de la création du Activity :", error);
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la création du Activity.",
    };
  }
}
