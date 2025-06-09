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
import { useAuth } from "@/context/AuthContext";
import { Permissions, Role } from "./model";

// 📌 Gestion des actions sur les rôles
export function useRoleActions() {
  const router = useRouter();
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [deleteRoleId, setDeleteRoleId] = useState<number | null>(null);
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
  const { permissions, loadingp } = useAuth();
  const canEdit = !loadingp && permissions.includes("edit-role");
  const canDelete = !loadingp && permissions.includes("delete-role");
  const canCreate = !loadingp && permissions.includes("create-role");
  const showActionsColumn = canDelete || canEdit;

  const handleCreateRole = () => {
    router.push("/roles/create");
  };

  const handleUpdateRole = (id: number) => {
    router.push(`/roles/update/${id}`);
  };

  const confirmDeleteRole = (id: number) => {
    setDeleteRoleId(id);
    setOpenDeleteDialog(true);
  };

  const deleteRole = async () => {
    if (deleteRoleId) {
      try {
        await deleteRoleAction(deleteRoleId);
        setOpenSuccessDialog(true);
      } catch (err) {
        console.error("Error deleting role:", err);
      }
      setOpenDeleteDialog(false);
      setDeleteRoleId(null);
    }
  };

  return {
    handleCreateRole,
    handleUpdateRole,
    confirmDeleteRole,
    deleteRole,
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

// 📌 Gestion de la liste des rôles
export function useRoleList() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [filteredRoles, setFilteredRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [deletedRole, setDeletedRole] = useState<Role | null>(null);

  useEffect(() => {
    async function fetchRoles() {
      setLoading(true);
      const result = await listRolesAction();
      if (result.success && Array.isArray(result.data.data)) {
        setRoles(result.data.data);
        setFilteredRoles(result.data.data);
      } else {
        setError(result.error || "Invalid data received.");
      }
      setLoading(false);
    }

    fetchRoles();
  }, []);

  useEffect(() => {
    if (!search) {
      setFilteredRoles(roles);
    } else {
      const lowercasedSearch = search.toLowerCase();
      setFilteredRoles(
        roles.filter((role) =>
          role.name.toLowerCase().includes(lowercasedSearch)
        )
      );
    }
  }, [search, roles]);

  return {
    roles,
    filteredRoles,
    loading,
    error,
    deletedRole,
    setDeletedRole,
    search,
    setSearch,
    setRoles,
  };
}

// Hook pour gérer le formulaire de création/mise à jour d'un rôle
export function useRoleForm() {
  const { id } = useParams();
  const effectiveId = id?.toString();
  const router = useRouter();
  const isUpdate = !!id;
  const [allPermissions, setAllPermissions] = useState<Permissions[]>([]);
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
        //console.log("Permissions récupérées", permissionsRes.data);

        // Si c'est une mise à jour, charger les données du rôle
        if (isUpdate && effectiveId) {
          const roleRes = await getRoleByIdAction(effectiveId);
          const roleData = roleRes.data.data;
          //console.log(roleData.permissions);

          setValue("name", roleData.name);
          setValue(
            "permissions",
            roleData.permissions?.map((p: { id: number }) => p.id) || []
          );
        }
      } catch (err) {
        console.error("Erreur lors du chargement des données :", err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [id, isUpdate, setValue, effectiveId]);

  async function onSubmit(data: RoleData) {
    try {
      if (isUpdate && effectiveId) {
        await updateRoleAction(effectiveId, data);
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
