"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { userSchema, Role, UserData } from "@/lib/definitions/ModelUser";
import { zodResolver } from "@hookform/resolvers/zod";
import { User } from "@/app/users/model";
import {
  listRolesAction,
  updateUserAction,
  getUserByIdAction,
  deleteUserAction,
  listUsersAction,
} from "@/actions/users";
import { listServiceAction } from "@/actions/services";

export function useUserAction() {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [visibleColumns, setVisibleColumns] = useState({
    registration_number: true,
    firstname: true,
    lastname: true,
    email: true,
    position: true,
    service: true,
    roles: true,
  });

  const router = useRouter();

  useEffect(() => {
    async function fetchUsers() {
      setLoading(true);
      const result = await listUsersAction();

      if (result.success && Array.isArray(result.data.data)) {
        setUsers(result.data.data);
        setFilteredUsers(result.data.data);
      } else {
        setError(result.error || "Invalid data received.");
      }

      setLoading(false);
    }

    fetchUsers();
  }, []);

  useEffect(() => {
    if (!search) {
      setFilteredUsers(users);
    } else {
      const lowercasedSearch = search.toLowerCase();
      setFilteredUsers(
        users.filter(
          (user) =>
            user.firstname.toLowerCase().includes(lowercasedSearch) ||
            user.lastname.toLowerCase().includes(lowercasedSearch) ||
            user.email.toLowerCase().includes(lowercasedSearch) ||
            user.registration_number.toLowerCase().includes(lowercasedSearch)
        )
      );
    }
  }, [search, users]);

  const handleUpdateUser = (userId: string) => {
    router.push(`/users/update/${userId}`);
  };

  const handleDeleteUser = async (userId: string) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setLoading(true);
      const result = await deleteUserAction(userId);

      if (result.success) {
        setUsers(users.filter((user) => user.id !== userId));
        setFilteredUsers(filteredUsers.filter((user) => user.id !== userId));
        alert("User deleted successfully.");
      } else {
        setError(result.error || "An error occurred while deleting the user.");
      }

      setLoading(false);
    }
  };

  return {
    users,
    filteredUsers,
    search,
    setSearch,
    loading,
    error,
    visibleColumns,
    setVisibleColumns,
    handleUpdateUser,
    handleDeleteUser,
  };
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
      service_id: undefined,
      email: "",
      roles: [],
    },
  });

  const selectedRoles = watch("roles");
  const selectedService = watch("service_id");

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
        //console.log("User service_id récupéré :", userData.service_id);

        setValue("email", userData.email);
        setValue(
          "roles",
          userData.roles.map((role) => role.id)
        );
        setAllServices(serviceData);
        setAllRoles(rolesData);
      } catch (err) {
        //console.error("Erreur lors du chargement des données :", err);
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

    errors,
  };
}
