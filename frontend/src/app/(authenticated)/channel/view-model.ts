// useChannel.ts

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ChannelData, ChannelSchema } from "./model";

// Actions pour gérer les canaux
import {
  listChannelAction,
  createChannelAction,
  updateChannelAction,
  deleteChannelAction,
} from "@/actions/channels";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useAuth } from "@/context/AuthContext";

// 📌 Actions pour gérer les canaux
export function useChannelActions() {
  const router = useRouter();
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [deleteChannelId, setDeleteChannelId] = useState<number | string | null>(null);
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
   const { permissions, loadingp } = useAuth();
    const canEdit = !loadingp && permissions.includes("edit-channel");
    const canDelete = !loadingp && permissions.includes("delete-channel");
    const canCreate = !loadingp && permissions.includes("create-channel");
    const showActionsColumn = canDelete || canEdit;

  // Fonction pour confirmer la suppression du canal
  const confirmDeleteChannel = (id: number | string) => {
    setDeleteChannelId(id);
    setOpenDeleteDialog(true);
  };

  // Fonction pour supprimer un canal
  const deleteChannel = async () => {
    if (deleteChannelId) {
      try {
        await deleteChannelAction(deleteChannelId); // Appel à l'API pour supprimer
        setOpenSuccessDialog(true);
        window.location.reload(); // Rafraîchissement de la page après suppression
      } catch (err) {
        console.error("Erreur lors de la suppression du canal:", err);
      }
      setOpenDeleteDialog(false);
      setDeleteChannelId(null);
    }
  };

  return {
    confirmDeleteChannel,
    deleteChannel,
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

// 📌 Gestion de la liste des canaux
export function useChannelList() {
  const [channels, setChannels] = useState<ChannelData[]>([]);
  const [filteredChannels, setFilteredChannels] = useState<ChannelData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState<string>("");

  useEffect(() => {
    // Fonction pour récupérer les canaux depuis l'API
    async function fetchChannels() {
      setLoading(true);
      const result = await listChannelAction();

      if (result.success && Array.isArray(result.data)) {
        setChannels(result.data);
        setFilteredChannels(result.data);
      } else {
        setError(result.error || "Données invalides reçues.");
      }
      setLoading(false);
    }

    fetchChannels();
  }, []);

  useEffect(() => {
    // Filtrage des canaux en fonction de la recherche
    if (!search) {
      setFilteredChannels(channels);
    } else {
      const lowercasedSearch = search.toLowerCase();
      setFilteredChannels(
        channels.filter((channel) =>
          channel.name.toLowerCase().includes(lowercasedSearch)
        )
      );
    }
  }, [search, channels]);

  return {
    channels,
    filteredChannels,
    loading,
    error,
    search,
    setSearch,
  };
}

// 📌 Gestion du formulaire de canal (ajout / mise à jour)
export function useChannelDialog(channel?: { id: number | string; name: string } | null) {
  const isUpdate = !!channel; // Vérifie si nous sommes en mode mise à jour ou ajout
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ChannelData>({
    resolver: zodResolver(ChannelSchema), // Validation avec Zod
    defaultValues: {
      name: channel?.name || "",
    },
  });

  useEffect(() => {
    // Remplir les valeurs par défaut lors de la mise à jour
    if (isUpdate && channel) {
      setValue("name", channel.name);
    }
  }, [isUpdate, channel, setValue]);

  async function onSubmit(
    data: ChannelData,
    onOpenChange: (isOpen: boolean) => void,
    onSuccess: () => void
  ) {
    try {
      setIsLoading(true);
      if (isUpdate && channel) {
        // Mise à jour d'un canal existant
        await updateChannelAction(channel.id, data);
      } else {
        // Création d'un nouveau canal
        await createChannelAction(data);
      }
      window.location.reload(); // Rafraîchissement après soumission
      onOpenChange(false);
      onSuccess();
    } catch (err) {
      console.error("Erreur lors de la sauvegarde du canal:", err);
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
