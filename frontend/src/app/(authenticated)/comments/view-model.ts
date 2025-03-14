"use client";

import { useState, useEffect, useCallback } from "react";
import { listCommentAction, createCommentAction, deleteCommentAction } from "@/actions/comments";
import { useAuth } from "@/context/AuthContext";

export const useComments = (activityId: string) => {
  const { user } = useAuth();
  const [comments, setComments] = useState<
    { 
      id: number; 
      content: string; 
      user: { id: number; first_name: string; last_name: string }; 
      created_at: string; 
      files?: string[]; 
    }[]
  >([]);
  
  const [newComment, setNewComment] = useState<string>("");
  const [newFiles, setNewFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [deletingCommentId, setDeletingCommentId] = useState<number | null>(null);
  const [deleteSuccess, setDeleteSuccess] = useState<string | null>(null);
  const [commentToDelete, setCommentToDelete] = useState(null);
  const [showDialog, setShowDialog] = useState(false);
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
  // Récupérer les commentaires
  useEffect(() => {
    if (!activityId) return;

    const fetchComments = async () => {
      setLoading(true);
      setError(null);

      const response = await listCommentAction(activityId);
      console.log("✅ Réponse complète de l'API :", response);

      if (response.success) {
        console.log("✅ Commentaires reçus :", response.data.data);

        // Vérification et normalisation des fichiers reçus
        const normalizedComments = response.data.data.map((comment: any) => ({
          ...comment,
          files: Array.isArray(comment.files) ? comment.files : [],
        }));

        setComments(normalizedComments);
      } else {
        setError(response.error);
      }
      setLoading(false);
    };

    fetchComments();
  }, [activityId]);

  // Ajouter un commentaire avec fichiers joints
  const handleCreateComment = useCallback(async () => {
    if (!newComment.trim()) {
      setError("Le commentaire ne peut pas être vide !");
      return;
    }

    if (!activityId || !user?.id) {
      setError("Erreur : ID d'activité ou utilisateur manquant !");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("content", newComment);
      formData.append("activity_id", activityId);
      formData.append("user_id", user.id.toString());

      // Ajouter les fichiers s'ils existent
      newFiles.forEach((file) => {
        formData.append("files[]", file);
      });

      const response = await createCommentAction({
        content: newComment,
        activity_id: activityId,
        user_id: user.id,
        files: newFiles,
      });

      if (response.success && response.data) {
        setComments((prev) => [...prev, response.data]);
        setNewComment("");
        setNewFiles([]);
      } else {
        setError(response.error || "Erreur lors de l'ajout du commentaire.");
      }
    } catch (err) {
      setError("Une erreur est survenue lors de la création du commentaire.");
    } finally {
      setIsSubmitting(false);
    }
  }, [newComment, newFiles, activityId, user?.id]);

  // Gestion des fichiers joints
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setNewFiles(Array.from(e.target.files));
    }
  };

  // Supprimer un commentaire et ses fichiers associés
  const handleDeleteComment = async (commentId: number) => {
    if (!commentId) return;

    setDeletingCommentId(commentId);
    setError(null);

    try {
      const response = await deleteCommentAction(commentId);
      if (response.success) {
        setComments((prev) => prev.filter((comment) => comment.id !== commentId));
        setDeleteSuccess("Votre commentaire et ses fichiers ont été supprimés.");
      } else {
        setError(response.error || "Erreur lors de la suppression.");
      }
    } catch (err) {
      setError("Une erreur est survenue lors de la suppression du commentaire.");
    } finally {
      setDeletingCommentId(null);
      setTimeout(() => setDeleteSuccess(null), 3000);
    }
  };
  const confirmDelete = async () => {
    if (commentToDelete !== null) {
      await handleDeleteComment(commentToDelete);
      setShowDialog(false);
      setOpenSuccessDialog(true);
    }
  };

  return {
    comments,
    newComment,
    setNewComment,
    newFiles,
    handleFileChange,
    loading,
    error,
    isSubmitting,
    handleCreateComment,
    handleDeleteComment,
    deletingCommentId,
    deleteSuccess,
    confirmDelete,
    setShowDialog,
    showDialog,
    openSuccessDialog,
    setCommentToDelete,
    setOpenSuccessDialog,
  };
};
