// usePriority.ts

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// Actions API pour la gestion des priorités
import {
  listPriorityAction,
  createPriorityAction,
  updatePriorityAction,
  deletePriorityAction,
} from "@/actions/priorities"; // Assure-toi que ces actions sont bien définies

import { PriorityData, PrioritySchema } from "./model";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useAuth } from "@/context/AuthContext";

// 📌 Gestion des actions sur les priorités
export function usePriorityActions() {
  const router = useRouter();
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [deletePriorityId, setDeletePriorityId] = useState<number | null>(null);
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
   const { permissions, loadingp } = useAuth();
      const canEdit = !loadingp && permissions.includes("edit-priority");
      const canDelete = !loadingp && permissions.includes("delete-priority");
      const canCreate = !loadingp && permissions.includes("create-priority");
      const showActionsColumn = canDelete || canEdit;

  // Fonction pour confirmer la suppression d'une priorité
  const confirmDeletePriority = (id: number) => {
    setDeletePriorityId(id);
    setOpenDeleteDialog(true);
  };

  // Fonction pour supprimer une priorité
  const deletePriority = async () => {
    if (deletePriorityId) {
      try {
        await deletePriorityAction(deletePriorityId); // Appel à l'API pour supprimer la priorité
        setOpenSuccessDialog(true);
        window.location.reload(); // Rafraîchissement de la page après la suppression
      } catch (err) {
        console.error("Erreur lors de la suppression de la priorité:", err);
      }
      setOpenDeleteDialog(false);
      setDeletePriorityId(null);
    }
  };

  return {
    confirmDeletePriority,
    deletePriority,
    openDeleteDialog,
    setOpenDeleteDialog,
    openSuccessDialog,
    setOpenSuccessDialog,
    canDelete,
    canEdit,
    showActionsColumn,
    canCreate,
  };
}

// 📌 Gestion de la liste des priorités
export function usePriorityList() {
  const [priorities, setPriorities] = useState<PriorityData[]>([]);
  const [filteredPriorities, setFilteredPriorities] = useState<PriorityData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState<string>("");

  useEffect(() => {
    // Fonction pour récupérer les priorités depuis l'API
    async function fetchPriorities() {
      setLoading(true);
      const result = await listPriorityAction();

      if (result.success && Array.isArray(result.data)) {
        setPriorities(result.data);
        setFilteredPriorities(result.data);
      } else {
        setError(result.error || "Données invalides reçues.");
      }
      setLoading(false);
    }

    fetchPriorities();
  }, []);

  useEffect(() => {
    // Filtrage des priorités en fonction de la recherche
    if (!search) {
      setFilteredPriorities(priorities);
    } else {
      const lowercasedSearch = search.toLowerCase();
      setFilteredPriorities(
        priorities.filter((priority) =>
          priority.name.toLowerCase().includes(lowercasedSearch)
        )
      );
    }
  }, [search, priorities]);

  return {
    priorities,
    filteredPriorities,
    loading,
    error,
    search,
    setSearch,
  };
}

// 📌 Gestion du formulaire de priorité (ajout / mise à jour)
export function usePriorityDialog(priority?: { id: number; name: string } | null) {
  const isUpdate = !!priority; // Vérifie si nous sommes en mode mise à jour ou ajout
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<PriorityData>({
    resolver: zodResolver(PrioritySchema), // Validation du formulaire avec Zod
    defaultValues: {
      name: priority?.name || "",
    },
  });

  useEffect(() => {
    // Remplir les valeurs par défaut lors de la mise à jour
    if (isUpdate && priority) {
      setValue("name", priority.name);
    }
  }, [isUpdate, priority, setValue]);

  async function onSubmit(
    data: PriorityData,
    onOpenChange: (isOpen: boolean) => void,
    onSuccess: () => void
  ) {
    try {
      setIsLoading(true);
      if (isUpdate && priority) {
        // Mise à jour d'une priorité existante
        await updatePriorityAction(priority.id, data);
      } else {
        // Création d'une nouvelle priorité
        await createPriorityAction(data);
      }
      window.location.reload(); // Rafraîchissement après soumission
      onOpenChange(false);
      onSuccess();
    } catch (err) {
      console.error("Erreur lors de la sauvegarde de la priorité:", err);
    } finally {
      setIsLoading(false);
    }
  }

  return {
    register,
    handleSubmit,
    onSubmit,
    isLoading,
    errors,
    isUpdate,
  };
}
