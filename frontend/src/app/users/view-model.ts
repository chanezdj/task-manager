"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { userSchema, Role, UserData } from "@/lib/definitions/ModelUser";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  listRolesAction,
  updateUserAction,
  getUserByIdAction,
  deleteUserAction,
} from "@/actions/users";
import { listServiceAction } from "@/actions/services";

export function useUserActions() {
  const router = useRouter();

  const handleShowUser = (id: number) => {
    router.push(`/users/show/${id}`);
  };

  const handleUpdateUser = (id: number) => {
    router.push(`/users/update/${id}`);
  };

  const handleDeleteUser = async (id: number) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );
    if (isConfirmed) {
      try {
        await deleteUserAction(id);
        alert("User successfully deleted!");
        router.push("/users"); // Redirige vers la liste après suppression
      } catch (err) {
        //console.error("Error deleting user:", err);
        alert("An error occurred while deleting the user.");
      }
    }
  };

  return { handleShowUser, handleUpdateUser, handleDeleteUser };
}
export function useUpdateUser() {
  const { id } = useParams();
  const router = useRouter();
  const [allServices, setAllServices] = useState<Service[]>([]);
  const [allRoles, setAllRoles] = useState<Role[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // React Hook Form avec validation Zod
  const {
    setValue, // Ajout de setValue pour modifier la valeur sélectionnée
    watch, // Permet de suivre la valeur du service sélectionné
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserData>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      firstname: "",
      lastname: "",
      position: "",
      service_id: 2,
      email: "",
      roles: [],
    },
  });

  const selectedRoles = watch("roles");
  const selectedService = watch("service_id");
  const values = watch();

  useEffect(() => {
    async function fetchData() {
      try {
        const [userRes, rolesRes, servicesRes] = await Promise.all([
          getUserByIdAction(id),

          listRolesAction(),
          listServiceAction(),
        ]);
        const serviceData = servicesRes.data.data;
        const userData = userRes.data.data;

        const rolesData = rolesRes.data.data;

        // Récupérer les anciennes valeurs
        setValue("firstname", userData.firstname);
        setValue("lastname", userData.lastname);
        setValue("position", userData.position);
        setValue("service_id", userData.service_id);
        console.log("User service_id récupéré :", userData.service_id);

        setValue("email", userData.email);
        setValue(
          "roles",
          userData.roles.map((role) => role.id)
        );
        setAllServices(serviceData);
        setAllRoles(rolesData);
      } catch (err) {
        console.error("Erreur lors du chargement des données :", err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [id, setValue]);

  async function onSubmit(data: UserData) {
    try {
      //console.log("call Update", data);

      const response = await updateUserAction(id, data);

      if (response.success) {
        //console.log("✅ Mise à jour réussie :", response.data);
        router.push("/users");
      } else {
        //console.error("❌ Erreur lors de la mise à jour :", response.error);
      }
    } catch (err) {
      //console.error("❌ Erreur dans onSubmit :", err);
    }
  }

  return {
    register,
    handleSubmit,
    onSubmit,
    setValue,
    selectedRoles,
    allRoles,
    isLoading,
    allServices,
    selectedService,
    values,
    errors,
  };
}
