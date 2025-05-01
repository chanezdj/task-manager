"use server";

import { DashboardApi } from "@/api/endPoints/dashboard";
import { redirect } from "next/navigation";

export async function getSRByMonthAction(year?: number, service_id?: number) {
  try {
    const response = await DashboardApi.srByMonth(year, service_id);

    return { success: true, data: response.data };
  } catch (error) {
    console.error("❌ Erreur SR par mois :", error);
    if (error.response?.status === 403) redirect("/errors/403");
    return {
      success: false,
      error: error.response?.data?.message || "Erreur chargement SR mensuel",
    };
  }
}
export async function getProjectByYearAction(
  year?: number,
  service_id?: number
) {
  try {
    const response = await DashboardApi.projectByYear(year, service_id);

    return { success: true, data: response.data };
  } catch (error) {
    console.error("❌ Erreur SR par mois :", error);
    if (error.response?.status === 403) redirect("/errors/403");
    return {
      success: false,
      error: error.response?.data?.message || "Erreur chargement SR mensuel",
    };
  }
}
export async function AllByUserAction(
  year?: number,

  user_id?: number,
  service_id?: number
) {
  try {
    const response = await DashboardApi.AllByUser(year, user_id, service_id);

    return { success: true, data: response.data };
  } catch (error) {
    console.error("❌ ErreurBY USRR:", error);
    if (error.response?.status === 403) redirect("/errors/403");
    return {
      success: false,
      error: error.response?.data?.message || "Erreur chargement SR mensuel",
    };
  }
}
export async function getSRByWeightAction(year?: number, service_id?: number) {
  try {
    const response = await DashboardApi.srByWeight(year, service_id);
    return { success: true, data: response.data };
  } catch (error) {
    console.error("❌ Erreur SR par poids :", error);
    if (error.response?.status === 403) redirect("/errors/403");
    return {
      success: false,
      error: error.response?.data?.message || "Erreur chargement SR poids",
    };
  }
}
export async function getSRByStatus(year?: number, service_id?: number) {
  try {
    const response = await DashboardApi.srByStatus(year, service_id);

    return { success: true, data: response.data };
  } catch (error) {
    console.error("❌ Erreur SR par status :", error);
    if (error.response?.status === 403) redirect("/errors/403");
    return {
      success: false,
      error: error.response?.data?.message || "Erreur chargement SR status",
    };
  }
}

export async function getSRByChannelAction(year?: number, service_id?: number) {
  try {
    const response = await DashboardApi.srByChannel(year, service_id);
    return { success: true, data: response.data };
  } catch (error) {
    console.error("❌ Erreur SR par canal :", error);
    if (error.response?.status === 403) redirect("/errors/403");
    return {
      success: false,
      error: error.response?.data?.message || "Erreur chargement SR canal",
    };
  }
}
