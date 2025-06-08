"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  serviceSchema,
  ServiceData,
  User,
  Service,
} from "@/app/(authenticated)/services/model";
import { listUsersAction } from "@/actions/users";
import {
  getServiceByIdAction,
  updateServiceAction,
  createServiceAction,
  deleteServiceAction,
  listServiceAction,
} from "@/actions/services";
import { useAuth } from "@/context/AuthContext";

// Hook pour gérer le formulaire de création/mise à jour d'un service
export function useServiceForm() {
  const { id } = useParams();
  const stringId = id as string;
  const router = useRouter();
  const isUpdate = !!id;
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ServiceData>({
    resolver: zodResolver(serviceSchema),
    defaultValues: {
      name: "",
      users: [],
    },
  });

  const selectedUsers = watch("users") || [];

  useEffect(() => {
    async function fetchData() {
      try {
        const usersRes = await listUsersAction();
        setAllUsers(usersRes.data.data);
        console.log("users servis", usersRes.data.data);

        if (isUpdate) {
          const serviceRes = await getServiceByIdAction(stringId);
          const serviceData = serviceRes.data.data;

          setValue("name", serviceData.name);
          setValue("users", serviceData.users?.map((u: User) => u.id) || []);
        }
      } catch (err) {
        console.error("Erreur lors du chargement des données :", err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [id, isUpdate, setValue, stringId]);

  async function onSubmit(data: ServiceData) {
    try {
      if (isUpdate) {
        await updateServiceAction(stringId, data);
      } else {
        await createServiceAction(data);
      }
      router.push("/services");
    } catch (err) {
      console.error("Erreur lors de l'enregistrement :", err);
    }
  }

  return {
    register,
    handleSubmit,
    onSubmit,
    setValue,
    selectedUsers,
    allUsers,
    isLoading,
    errors,
    isUpdate,
    isSubmitting,
  };
}

export function useServiceViewModel() {
  const router = useRouter();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [visibleColumns, setVisibleColumns] = useState({
    ID: true,
    Name: true,
    Users: true,
  });
  const { permissions, loadingp } = useAuth();
  const canEdit = !loadingp && permissions.includes("edit-type_activities");
  const canDelete = !loadingp && permissions.includes("delete-type_activities");
  const canCreate = !loadingp && permissions.includes("delete-type_activities");
  const showActionsColumn = canDelete || canEdit;
  const [serviceToDelete, setServiceToDelete] = useState<number | null>(null);

  useEffect(() => {
    async function fetchServices() {
      setLoading(true);
      try {
        const result = await listServiceAction();
        //console.log("📋 Données reçues :", result);
        if (result.success && Array.isArray(result.data.data)) {
          setServices(result.data.data);
        } else {
          setError(result.error || "Données invalides reçues.");
        }
      } catch (err) {
        setError("Une erreur s'est produite lors du chargement des services.");
        console.error("Erreur de chargement :", err);
      }
      setLoading(false);
    }
    fetchServices();
  }, []);

  // Filtrage des services basé sur la recherche
  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleUpdateService = (id: number) => {
    router.push(`/services/update/${id}`);
  };

  const handleCreateService = () => {
    router.push(`/services/create`);
  };

  const handleDeleteService = async (id: number) => {
    try {
      await deleteServiceAction(id);
      setServices((prev) => prev.filter((service) => service.id !== id));
      setOpenSuccessDialog(true); // Afficher un message de succès
    } catch (err) {
      setError("Erreur lors de la suppression du service.");
      console.error("Erreur lors de la suppression :", err);
    }
    setServiceToDelete(null);
  };

  return {
    services,
    loading,
    error,
    handleUpdateService,
    handleCreateService,
    handleDeleteService,
    serviceToDelete,
    setServiceToDelete,
    filteredServices,
    search,
    setSearch, // Ajout du setter pour la recherche
    openSuccessDialog,
    setOpenSuccessDialog, // Ajout du setter pour le dialog de succès
    openDeleteDialog,
    setOpenDeleteDialog, // Ajout du setter pour le dialog de suppression
    visibleColumns,
    setVisibleColumns,
    canDelete,
    canEdit,
    showActionsColumn,
    canCreate, // Ajout du setter pour modifier les colonnes visibles
  };
}
