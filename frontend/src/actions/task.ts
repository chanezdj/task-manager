"use server";

import { TaskApi } from "@/api/endPoints/tasks";
import { redirect } from "next/navigation";

export async function listTaskAction(
  filters?: Record<string, string>,
  activityId?: number | string,
  page = null,
  perPage = null
) {
  try {
    //console.log("📡 Appel API avec :", { filters, activityId, page, perPage });

    const response = await TaskApi.list(filters, activityId, page, perPage);
    //console.log("tasks list ", response.data);
    return { success: true, data: response.data };
  } catch (error) {
    console.error("❌ Erreur lors de la récupération des tâches :", error);
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des tâches.",
    };
  }
}

export async function getTaskByIdAction(id: number | string) {
  try {
    console.log("apel get ");
    const response = await TaskApi.show(id);
    return { success: true, data: response.data.data };
  } catch (error) {
    console.error(
      `❌ Erreur lors de la récupération de la tâche ${id} :`,
      error
    );
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la récupération de la tâche.",
    };
  }
}

export async function updateTaskAction(id: number | string, taskData: object) {
  try {
    console.log(`✏️ Mise à jour de la tâche ${id}...`, taskData);
    const response = await TaskApi.update(id, taskData);
    console.log("✅ Tâche mise à jour :", response.data);
    return { success: true, data: response.data };
  } catch (error) {
    console.error(
      `❌ Erreur lors de la mise à jour de la tâche ${id} :`,
      error
    );
    if (error.response?.status === 403) {
      console.log(
        "🚨 Redirection vers /errors/403 car erreur 403 reçue du backend"
      );
      //redirect("/errors/403"); // 🚀 Redirection vers la page 403
    }
    console.error(
      `❌ Erreur lors de la mise à jour de la tâche ${id} :`,
      error
    );
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la mise à jour de la tâche.",
    };
  }
}

export async function createTaskAction(taskData: object) {
  try {
    console.log("🆕 Création d'une tâche...");
    const response = await TaskApi.create(taskData);
    console.log("✅ Tâche créée :", response.data);
    return { success: true, data: response.data };
  } catch (error) {
    if (error.response?.status === 403) {
      // redirect("/errors/403"); // 🚀 Redirection vers la page 403
    }
    console.error("❌ Erreur lors de la création de la tâche :", error);
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la création de la tâche.",
    };
  }
}

export async function deleteTaskAction(id: number | string) {
  try {
    console.log(`🗑️ Suppression de la tâche ${id}...`);
    await TaskApi.delete(id);
    console.log("✅ Tâche supprimée.");
    return { success: true };
  } catch (error) {
    console.error(
      `❌ Erreur lors de la suppression de la tâche ${id} :`,
      error
    );
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la suppression de la tâche.",
    };
  }
}
