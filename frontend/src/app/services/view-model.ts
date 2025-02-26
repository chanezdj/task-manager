"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { serviceSchema, ServiceData } from "@/app/services/model";
import { listUsersAction } from "@/actions/users";
// Actions API
import {
  getServiceByIdAction,
  updateServiceAction,
  createServiceAction,
  deleteServiceAction,
  listServiceAction,
} from "@/actions/services";

// Hook pour gérer le formulaire de création/mise à jour d'un service
export function useServiceForm() {
  const { id } = useParams();
  const router = useRouter();
  const isUpdate = !!id;
  const [allUsers, setAllUsers] = useState<{ id: number; email: string }[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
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
        console.log("users servi", usersRes.data.data);

        if (isUpdate) {
          const serviceRes = await getServiceByIdAction(id);
          const serviceData = serviceRes.data.data;

          setValue("name", serviceData.name);
          setValue("users", serviceData.users?.map((u: any) => u.id) || []);
        }
      } catch (err) {
        console.error("Erreur lors du chargement des données :", err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [id, isUpdate, setValue]);

  async function onSubmit(data: ServiceData) {
    try {
      if (isUpdate) {
        await updateServiceAction(id, data);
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
  };
}

export function useServiceViewModel() {
  const router = useRouter();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchServices() {
      setLoading(true);
      try {
        const result = await listServiceAction();
        console.log("📋 Données reçues :", result);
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

  const handleUpdateService = (id: number) => {
    router.push(`/services/update/${id}`);
  };
  const handleCreateService = () => {
    router.push(`/services/create`);
  };

  const handleDeleteService = async (id: number) => {
    const isConfirmed = window.confirm(
      "Êtes-vous sûr de vouloir supprimer ce service ?"
    );
    if (isConfirmed) {
      try {
        await deleteServiceAction(id);
        alert("Service supprimé avec succès !");
        setServices((prev) => prev.filter((service) => service.id !== id));
      } catch (err) {
        console.error("Erreur lors de la suppression :", err);
        alert("Une erreur s'est produite lors de la suppression.");
      }
    }
  };

  return {
    services,
    loading,
    error,
    handleUpdateService,
    handleDeleteService,
    handleCreateService,
  };
}
