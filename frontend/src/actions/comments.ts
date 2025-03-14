"use server";

import { CommentApi } from "@/api/endPoints/comments";

// 📌 Récupérer tous les commentaires
export async function listCommentAction(activityId: number | string) {
  try {
    const response = await CommentApi.list(activityId);
    return { success: true, data: response.data };
  } catch (error) {
    console.error(
      "❌ Erreur lors de la récupération des commentaires :",
      error
    );
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors du chargement des commentaires.",
    };
  }
}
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

    if (commentData.files && commentData.files.length > 0) {
     /* commentData.files.forEach((file) => {
        formData.append("files[]", file);
      });*/
      formData.append("file", commentData.files[0]);
    }

    const response = await CommentApi.create(formData);
    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de l'ajout du commentaire.",
    };
  }
}
// 📌 Supprimer un commentaire (et ses fichiers associés)
export async function deleteCommentAction(id: number | string) {
  try {
    console.log(`🗑️ Suppression du commentaire ${id}...`);
    await CommentApi.delete(id);
    console.log("✅ Commentaire supprimé.");
    return { success: true };
  } catch (error) {
    console.error(
      `❌ Erreur lors de la suppression du commentaire ${id} :`,
      error
    );
    return {
      success: false,
      error:
        error.response?.data?.message ||
        "Erreur lors de la suppression du commentaire.",
    };
  }
}
