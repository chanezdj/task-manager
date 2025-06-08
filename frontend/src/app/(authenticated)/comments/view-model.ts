"use client";

import { useState, useEffect, useCallback } from "react";
import {
  listCommentAction,
  createCommentAction,
  deleteCommentAction,
} from "@/actions/comments";
import { useAuth } from "@/context/AuthContext";
import { Comment } from "./model";

export const useComments = (activityId: string) => {
  const { user } = useAuth();
  const [comments, setComments] = useState<Comment[]>([]);

  const [newComment, setNewComment] = useState<string>("");
  const [newFiles, setNewFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [deletingCommentId, setDeletingCommentId] = useState<number | null>(
    null
  );
  const [deleteSuccess, setDeleteSuccess] = useState<string | null>(null);
  const [commentToDelete, setCommentToDelete] = useState<number | null>(null);
  const [showDialog, setShowDialog] = useState(false);
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
  const { permissions, loadingp } = useAuth();
  const canCreate = !loadingp && permissions.includes("create-comment");
  const canDelete = !loadingp && permissions.includes("delete-comment");
  // Récupérer les commentaires
  useEffect(() => {
    if (!activityId) return;

    const fetchComments = async () => {
      setLoading(true);
      setError(null);

      const response = await listCommentAction(activityId);
      //console.log("✅ Réponse complète de l'API :", response);

      if (response.success) {
        console.log("✅ Commentaires reçus :", response.data);

        // Vérification et normalisation des fichiers reçus
        const normalizedComments = response.data.map((comment: Comment) => ({
          ...comment,
          files: Array.isArray(comment.files) ? comment.files : [],
        }));

        setComments(normalizedComments);
      } else {
        setError(
          response.error ? response.error : "Erreur lors de vu du commentaire."
        );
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
      const response = await createCommentAction({
        content: newComment,
        activity_id: activityId,
        user_id: user.id,
        files: newFiles,
      });
      console.log(
        "content ,activityId, user.id,files: ",
        newComment,
        activityId,
        user.id,
        newFiles
      );

      if (response.success && response.data) {
        setComments((prev) => [...prev, response.data.data]);
        setNewComment("");
        setNewFiles([]);
      } else {
        setError(response.error || "Erreur lors de l'ajout du commentaire.");
      }
    } catch (err) {
      console.error("❌ Erreur création commentaire :", err);
      setError("Une erreur est survenue lors de la création du commentaire.");
    } finally {
      setIsSubmitting(false);
    }
  }, [newComment, newFiles, activityId, user?.id]);

  // Gestion des fichiers joints
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      console.log("📂 Fichiers sélectionnés :", filesArray);
      setNewFiles(filesArray);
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
        setComments((prev) =>
          prev.filter((comment) => comment.id !== commentId)
        );
        setDeleteSuccess(
          "Votre commentaire et ses fichiers ont été supprimés."
        );
      } else {
        setError(response.error || "Erreur lors de la suppression.");
      }
    } catch (err) {
      console.error("❌ Erreur création commentaire :", err);
      setError(
        "Une erreur est survenue lors de la suppression du commentaire."
      );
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
    canCreate,
    canDelete,
  };
};
