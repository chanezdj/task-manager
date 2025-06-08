"use server";

import { CommentApi } from "@/api/endPoints/comments";
import { redirect } from "next/navigation";
import { AxiosError } from "axios";
interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string[]>;
  [key: string]: unknown;
}
// 📌 Récupérer tous les commentaires
export async function listCommentAction(activityId: number | string) {
  try {
    const response = await CommentApi.list(activityId);
    //console.log("respone", response.data.data);
    return { success: true, data: response.data.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;

    // Gestion des erreurs 403
    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    console.error("Erreur:", error);

    return {
      success: false,
      error: error.response?.data?.message || "Message d'erreur listcomment",
    };
  }
}

// 📌 Ajouter un commentaire avec fichiers
export async function createCommentAction(commentData: {
  content: string;
  activity_id: number | string;
  user_id: number | string;
  files?: File[];
}) {
  try {
    const formData = new FormData();
    formData.append("content", commentData.content);
    formData.append("activity_id", commentData.activity_id.toString());
    formData.append("user_id", commentData.user_id.toString());

    // ✅ Correction : Ajouter chaque fichier avec "files[]" pour que Laravel les reconnaisse
    if (commentData.files && commentData.files.length > 0) {
      commentData.files.forEach((file) => {
        formData.append("files[]", file); // ✅ Ajout correct des fichiers
      });
    }
    //console.log("form data ", formData);

    const response = await CommentApi.create(formData); // ✅ Pas besoin de headers ici, ils sont déjà gérés dans l'API

    return { success: true, data: response.data };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;

    // Gestion des erreurs 403
    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    console.error("Erreur:", error);

    return {
      success: false,
      error: error.response?.data?.message || "Message d'erreur CREATE comment",
    };
  }
}

// 📌 Supprimer un commentaire
export async function deleteCommentAction(id: number | string) {
  try {
    console.log(`🗑️ Suppression de l'activité ${id}...`);
    await CommentApi.delete(id);
    return { success: true };
  } catch (err) {
    const error = err as AxiosError<ApiErrorResponse>;

    // Gestion des erreurs 403
    if (error.response?.status === 403) {
      redirect("/errors/403");
    }

    console.error("Erreur  Delete comment:", error);

    return {
      success: false,
      error: error.response?.data?.message || "Message d'erreur Delete comment",
    };
  }
}
