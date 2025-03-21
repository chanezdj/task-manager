"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// Actions API
import {
  listTypeActivities,
  createTypeActivityAction,
  updateTypeActivityAction,
  deleteTypeActivityAction,
  // getTypeActivityByIdAction,
} from "@/actions/typeActivities";
import { ActivityData, ActivitySchema } from "./model";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useAuth } from "@/context/AuthContext";

// 📌 Gestion des actions sur les types d'activités
export function useTypeActivityActions() {
  const router = useRouter();
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [deleteTypeActivityId, setDeleteTypeActivityId] = useState<
    number | null
  >(null);
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
  const { permissions, loadingp } = useAuth();
  const canEdit = !loadingp && permissions.includes("edit-type_activities");
  const canDelete = !loadingp && permissions.includes("delete-type_activities");
  const canCreate = !loadingp && permissions.includes("delete-type_activities");
  const showActionsColumn = canDelete || canEdit;

  const confirmDeleteTypeActivity = (id: number) => {
    setDeleteTypeActivityId(id);
    setOpenDeleteDialog(true);
  };

  const deleteTypeActivity = async () => {
    if (deleteTypeActivityId) {
      try {
        await deleteTypeActivityAction(deleteTypeActivityId);
        setOpenSuccessDialog(true);
        window.location.reload();
      } catch (err) {
        console.error("Error deleting type activity:", err);
      }
      setOpenDeleteDialog(false);
      setDeleteTypeActivityId(null);
    }
  };

  return {
    confirmDeleteTypeActivity,
    deleteTypeActivity,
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

// 📌 Gestion de la liste des types d'activités
export function useTypeActivityList() {
  const [typeActivities, setTypeActivities] = useState([]);
  const [filteredTypeActivities, setFilteredTypeActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [visibleColumns, setVisibleColumns] = useState({
    ID: true,
    Title: true,
    Description: true,
    StartDate: true,
    DueDate: true,
    EndDate: true,
    Status: true,
    ServiceID: true,
    TypeActivityID: true,
  });

  useEffect(() => {
    async function fetchTypeActivities() {
      setLoading(true);
      const result = await listTypeActivities();

      if (result.success && Array.isArray(result.data)) {
        setTypeActivities(result.data);

        setFilteredTypeActivities(result.data);
      } else {
        setError(result.error || "Invalid data received.");
      }
      setLoading(false);
    }

    fetchTypeActivities();
  }, []);

  useEffect(() => {
    if (!search) {
      setFilteredTypeActivities(typeActivities);
    } else {
      const lowercasedSearch = search.toLowerCase();
      setFilteredTypeActivities(
        typeActivities.filter((activity) =>
          activity.name.toLowerCase().includes(lowercasedSearch)
        )
      );
    }
  }, [search, typeActivities]);

  return {
    typeActivities,
    filteredTypeActivities,
    loading,
    error,
    search,
    setSearch,
    setTypeActivities,
    visibleColumns,
    setVisibleColumns,
  };
}
export function useTypeActivityDialog(
  typeActivity?: { id: number; name: string } | null
) {
  const isUpdate = !!typeActivity;

  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ActivityData>({
    resolver: zodResolver(ActivitySchema),
    defaultValues: {
      name: typeActivity?.name || "",
    },
  });

  useEffect(() => {
    if (isUpdate && typeActivity) {
      setValue("name", typeActivity.name);
    }
  }, [isUpdate, typeActivity, setValue]);

  // ✅ Ajout de `onOpenChange` et `onSuccess` en paramètres
  async function onSubmit(
    data: ActivityData,
    onOpenChange: (isOpen: boolean) => void,
    onSuccess: () => void
  ) {
    try {
      setIsLoading(true);
      if (isUpdate && typeActivity) {
        await updateTypeActivityAction(typeActivity.id, data);
      } else {
        await createTypeActivityAction(data);
      }
      window.location.reload();
      onOpenChange(false); // ✅ Fermer le dialog après succès
      onSuccess(); // ✅ Rafraîchir la liste
    } catch (err) {
      console.error("Erreur lors de l'enregistrement :", err);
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
