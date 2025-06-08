"use server";

import { DashboardApi } from "@/api/endPoints/dashboard";
import { redirect } from "next/navigation";
import { AxiosError } from "axios";

interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string[]>;
  [key: string]: unknown;
}
export async function getSRByMonthAction(year?: number, service_id?: number) {
  try {
    const response = await DashboardApi.srByMonth(year, service_id);

    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération srbymonth :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error: error.response?.data?.message || "Erreur lors srbymonth.",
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
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération projectbyyear:", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement prjct by year.",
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
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération all by users :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement all by users.",
    };
  }
}
export async function getSRByWeightAction(year?: number, service_id?: number) {
  try {
    const response = await DashboardApi.srByWeight(year, service_id);
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération srbyweight :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement srbyweight.",
    };
  }
}
export async function getSRByStatus(year?: number, service_id?: number) {
  try {
    const response = await DashboardApi.srByStatus(year, service_id);

    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération srbyStatus :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement srbyStatus.",
    };
  }
}

export async function getSRByChannelAction(year?: number, service_id?: number) {
  try {
    const response = await DashboardApi.srByChannel(year, service_id);
    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;
    console.error("❌ Erreur lors de la récupération sr by channel :", error);

    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement sr by channel.",
    };
  }
}
