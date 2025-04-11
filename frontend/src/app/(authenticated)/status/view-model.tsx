"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// Actions API
import {
  listStatusAction,
  createStatusAction,
  updateStatusAction,
  deleteStatusAction,
} from "@/actions/statuses";
import { StatusData, StatusSchema } from "./model";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useAuth } from "@/context/AuthContext";

// 📌 Gestion des actions sur les statuts
export function useStatusActions() {
  const router = useRouter();
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [deleteStatusId, setDeleteStatusId] = useState<number | null>(null);
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
  const { permissions, loadingp } = useAuth();
  const canEdit = !loadingp && permissions.includes("edit-priority");
  const canDelete = !loadingp && permissions.includes("delete-priority");
  const canCreate = !loadingp && permissions.includes("create-priority");
  const showActionsColumn = canDelete || canEdit;

  const confirmDeleteStatus = (id: number) => {
    setDeleteStatusId(id);
    setOpenDeleteDialog(true);
  };

  const deleteStatus = async () => {
    if (deleteStatusId) {
      try {
        await deleteStatusAction(deleteStatusId);
        setOpenSuccessDialog(true);
        window.location.reload();
      } catch (err) {
        console.error("Error deleting status:", err);
      }
      setOpenDeleteDialog(false);
      setDeleteStatusId(null);
    }
  };

  return {
    confirmDeleteStatus,
    deleteStatus,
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

// 📌 Gestion de la liste des statuts
export function useStatusList() {
  const [statuses, setStatuses] = useState([]);
  const [filteredStatuses, setFilteredStatuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [visibleColumns, setVisibleColumns] = useState({
    ID: true,
    Name: true,
    color: true,
  });

  useEffect(() => {
    async function fetchStatuses() {
      setLoading(true);
      const result = await listStatusAction();

      if (result.success && Array.isArray(result.data)) {
        setStatuses(result.data);
        setFilteredStatuses(result.data);
      } else {
        setError(result.error || "Invalid data received.");
      }
      setLoading(false);
    }

    fetchStatuses();
  }, []);

  useEffect(() => {
    if (!search) {
      setFilteredStatuses(statuses);
    } else {
      const lowercasedSearch = search.toLowerCase();
      setFilteredStatuses(
        statuses.filter((status) =>
          status.name.toLowerCase().includes(lowercasedSearch)
        )
      );
    }
  }, [search, statuses]);

  return {
    statuses,
    filteredStatuses,
    loading,
    error,
    search,
    setSearch,
    setStatuses,
    visibleColumns,
    setVisibleColumns,
  };
}

// 📌 Gestion du formulaire de statut (ajout / mise à jour)
export function useStatusDialog(
  status?: { id: number; name: string; color: string } | null
) {
  const isUpdate = !!status;
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<StatusData>({
    resolver: zodResolver(StatusSchema),
    defaultValues: {
      name: status?.name || "",
      color: status?.color || "",
    },
  });

  useEffect(() => {
    if (isUpdate && status) {
      setValue("name", status.name);
      setValue("color", status.color);
    }
  }, [isUpdate, status, setValue]);

  async function onSubmit(
    data: StatusData,
    onOpenChange: (isOpen: boolean) => void,
    onSuccess: () => void
  ) {
    try {
      setIsLoading(true);
      if (isUpdate && status) {
        await updateStatusAction(status.id, data);
      } else {
        await createStatusAction(data);
      }
      window.location.reload();
      onOpenChange(false);
      onSuccess();
    } catch (err) {
      console.error("Error saving status:", err);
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
