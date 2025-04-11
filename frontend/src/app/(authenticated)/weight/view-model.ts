// src/app/(your-path)/weights/view-model.ts
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  listWeightsAction,
  createWeightAction,
  updateWeightAction,
  deleteWeightAction,
} from "@/actions/weights";
import { WeightData, WeightSchema } from "./model";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useAuth } from "@/context/AuthContext";


// 🧠 Actions spécifiques poids
export function useWeightActions() {
  const router = useRouter();
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [deleteWeightId, setDeleteWeightId] = useState<number | null>(null);
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
   const { permissions, loadingp } = useAuth();
    const canEdit = !loadingp && permissions.includes("edit-weights");
    const canDelete = !loadingp && permissions.includes("delete-weights");
    const canCreate = !loadingp && permissions.includes("create-weights");
    const showActionsColumn = canDelete || canEdit;
 

 
 
  const confirmDeleteWeight = (id: number) => {
    setDeleteWeightId(id);
    setOpenDeleteDialog(true);
  };

  const deleteWeight = async () => {
    if (deleteWeightId) {
      try {
        await deleteWeightAction(deleteWeightId);
        setOpenSuccessDialog(true);
        window.location.reload();
      } catch (err) {
        console.error("Erreur suppression poids :", err);
      }
      setOpenDeleteDialog(false);
      setDeleteWeightId(null);
    }
  };

  return {
    confirmDeleteWeight,
    deleteWeight,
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

// 📋 Liste des poids
export function useWeightList() {
  const [weights, setWeights] = useState([]);
  const [filteredWeights, setFilteredWeights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [visibleColumns, setVisibleColumns] = useState({
    ID: true,
    Name: true,
    Color: true,
    From: true,
    To: true,
  });

  useEffect(() => {
    async function fetchWeights() {
      setLoading(true);
      const result = await listWeightsAction();

      if (result.success && Array.isArray(result.data)) {
        setWeights(result.data);
        setFilteredWeights(result.data);
      } else {
        setError(result.error || "Erreur lors du chargement des poids.");
      }
      setLoading(false);
    }

    fetchWeights();
  }, []);

  useEffect(() => {
    if (!search) {
      setFilteredWeights(weights);
    } else {
      const lower = search.toLowerCase();
      setFilteredWeights(
        weights.filter((w: any) =>
          w.name.toLowerCase().includes(lower)
        )
      );
    }
  }, [search, weights]);

  return {
    weights,
    filteredWeights,
    loading,
    error,
    search,
    setSearch,
    setWeights,
    visibleColumns,
    setVisibleColumns,
  };
}

// 📥 Formulaire de création / modification
export function useWeightDialog(weight?: {
  id: number;
  name: string;
  color: string;
  from: number;
  to: number;
} | null) {
  const isUpdate = !!weight;
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<WeightData>({
    resolver: zodResolver(WeightSchema),
    defaultValues: {
      name: weight?.name || "",
      color: weight?.color || "",
      from: weight?.from || 0,
      to: weight?.to || 0,
    },
  });

  useEffect(() => {
    if (isUpdate && weight) {
      setValue("name", weight.name);
      setValue("color", weight.color);
      setValue("from", weight.from);
      setValue("to", weight.to);
    }
  }, [isUpdate, weight, setValue]);

  async function onSubmit(
    data: WeightData,
    onOpenChange: (isOpen: boolean) => void,
    onSuccess: () => void
  ) {
    try {
      setIsLoading(true);
      if (isUpdate && weight) {
        await updateWeightAction(weight.id, data);
      } else {
        await createWeightAction(data);
      }
      window.location.reload();
      onOpenChange(false);
      onSuccess();
    } catch (err) {
      console.error("Erreur lors de l’enregistrement :", err);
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
