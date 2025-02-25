"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useForm } from "react-hook-form";
//import { z } from "zod";
import { roleSchema,RoleData } from "@/lib/definitions/ModelUser";
import { zodResolver } from "@hookform/resolvers/zod";

// Actions API
import { 
  listPermissionsAction, 
  updateRoleAction, 
  getRoleByIdAction, 
  deleteRoleAction 
} from "@/actions/roles";

// Définition du modèle Role avec permissions
// const roleSchema = z.object({
//   id: z.number().optional(), // L'ID est optionnel pour éviter les erreurs
//   name: z.string().min(1, "Le nom est requis"),
//   permissions: z.array(z.number()).min(1, "Sélectionnez au moins une permission."),
// });

// // Type TypeScript pour le rôle
// type RoleData = z.infer<typeof roleSchema>;

// Hooks pour gérer les actions sur les rôles
export function useRoleActions() {
  const router = useRouter();

  const handleUpdateRole = (id: number) => {
    router.push(`/roles/update/${id}`);
  };

  const handleDeleteRole = async (id: number) => {
    const isConfirmed = window.confirm("Are you sure you want to delete this Role?");
    if (isConfirmed) {
      try {
        await deleteRoleAction(id);
        alert("Role successfully deleted!");
        router.push("/roles"); // Redirige vers la liste après suppression
      } catch (err) {
        console.error("Error deleting Role:", err);
        alert("An error occurred while deleting the Role.");
      }
    }
  };

  return { handleUpdateRole, handleDeleteRole };
}

// Hook pour gérer la mise à jour d'un rôle
export function useUpdateRole() {
  const { id } = useParams();
  const router = useRouter();
  const [Allpermissions, setAllpermissions] = useState<{ id: number; name: string }[]>([]);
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
        const [roleRes, permissionRes] = await Promise.all([
          getRoleByIdAction(id),
          listPermissionsAction(),
        ]);

        const roleData = roleRes.data.data;
        const permissionsData = permissionRes.data;

        setValue("name", roleData.name);
        setValue("permissions", roleData.permissions?.map((p: any) => p.id) || []);
        setAllpermissions(permissionsData);
      } catch (err) {
        console.error("Erreur lors du chargement des données :", err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [id, setValue]);

  async function onSubmit(data: RoleData) {
    try {
      console.log("call updaterole", data);
      await updateRoleAction(id, data);
      router.push("/roles");
    } catch (err) {
      console.error("Erreur lors de la mise à jour :", err);
    }
  }

  return {
    register,
    handleSubmit,
    onSubmit,
    setValue,
    selectedPermissions,
    Allpermissions,
    isLoading,
    errors,
  };
}
