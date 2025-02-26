"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useForm } from "react-hook-form";
//import { z } from "zod";
import { roleSchema, RoleData } from "@/lib/definitions/ModelUser";
import { zodResolver } from "@hookform/resolvers/zod";

// Actions API
import {
  listPermissionsAction,
  createRoleAction,
  updateRoleAction,
  getRoleByIdAction,
  deleteRoleAction,
  listRolesAction,
} from "@/actions/roles";

// Hooks pour gérer les actions sur les rôles

export function useRoleActions() {
  const router = useRouter();

  const handleCreateRole = () => {
    router.push("/roles/create");
  };

  const handleUpdateRole = (id: number) => {
    router.push(`/roles/update/${id}`);
  };

  const handleDeleteRole = async (id: number) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this Role?"
    );
    if (isConfirmed) {
      try {
        await deleteRoleAction(id);
        alert("Role successfully deleted!");
        router.refresh(); // Rafraîchir la page après suppression
      } catch (err) {
        console.error("Error deleting Role:", err);
        alert("An error occurred while deleting the Role.");
      }
    }
  };

  return { handleCreateRole, handleUpdateRole, handleDeleteRole };
}

export function useRoleList() {
  const [Roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchRoles() {
      setLoading(true);
      const result = await listRolesAction();
      console.log("📋 Données reçues :", result);

      if (result.success && Array.isArray(result.data.data)) {
        setRoles(result.data.data);
      } else {
        setError(result.error || "Données invalides reçues.");
      }

      setLoading(false);
    }

    fetchRoles();
  }, []);

  return { Roles, loading, error };
}

// Hook pour gérer le formulaire de création/mise à jour d'un rôle
export function useRoleForm() {
  const { id } = useParams();
  const router = useRouter();
  const isUpdate = !!id;
  const [allPermissions, setAllPermissions] = useState<
    { id: number; name: string }[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RoleData>({
    resolver: zodResolver(roleSchema),
    defaultValues: {
      name: "",
      permissions: [],
    },
  });

  const selectedPermissions = watch("permissions") || [];

  useEffect(() => {
    async function fetchData() {
      try {
        // Charger toutes les permissions
        const permissionsRes = await listPermissionsAction();
        setAllPermissions(permissionsRes.data);
        console.log("Permissions récupérées", permissionsRes.data);

        // Si c'est une mise à jour, charger les données du rôle
        if (isUpdate) {
          const roleRes = await getRoleByIdAction(id);
          const roleData = roleRes.data.data;
          console.log(roleData.permissions);

          setValue("name", roleData.name);
          setValue(
            "permissions",
            roleData.permissions?.map((p: any) => p.id) || []
          );
        }
      } catch (err) {
        console.error("Erreur lors du chargement des données :", err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [id, isUpdate, setValue]);

  async function onSubmit(data: RoleData) {
    try {
      if (isUpdate) {
        await updateRoleAction(id, data);
      } else {
        await createRoleAction(data);
      }
      router.push("/roles");
    } catch (err) {
      console.error("Erreur lors de l'enregistrement :", err);
    }
  }

  return {
    register,
    handleSubmit,
    onSubmit,
    setValue,
    selectedPermissions,
    allPermissions,
    isLoading,
    errors,
    isUpdate,
  };
}
