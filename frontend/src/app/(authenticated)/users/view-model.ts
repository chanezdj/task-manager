"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { userSchema, RoleData, UserData } from "@/lib/definitions/ModelUser";
import { zodResolver } from "@hookform/resolvers/zod";
import { User } from "@/app/(authenticated)/users/model";
import {
  listRolesAction,
  updateUserAction,
  getUserByIdAction,
  deleteUserAction,
  listUsersAction,
} from "@/actions/users";
import { listServiceAction } from "@/actions/services";
import { useAuth } from "@/context/AuthContext";
import { checkSession, UpdateProfileAction } from "@/actions/auth";
import { Service } from "../services/model";
import { Role } from "../roles/model";

export function useUserAction() {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  //const [deletedUser, setDeletedUser] = useState<User | null>(null);
  const [allServices, setAllServices] = useState<Service[]>([]);
  const [selectedService, setserviceSelected] = useState<number | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [visibleColumns, setVisibleColumns] = useState({
    registration_number: true,
    firstname: true,
    lastname: true,
    email: true,
    position: true,
    service: true,
    roles: true,
  });
  const { permissions, user, loadingp } = useAuth();
  const actor = user?.id ?? null;
  const actor_id = user?.service_id ?? null;
  const canEdit = !loadingp && permissions.includes("edit-user");
  const canDelete = !loadingp && permissions.includes("delete-user");

  const canEditOnly =
    !loadingp && !canEdit && permissions.includes("edit-my-users");
  const canDeleteOnly =
    !loadingp && !canDelete && permissions.includes("delete-my-users");

  const showOnly = canEditOnly || canDeleteOnly;
  const showActionsColumn = canDelete || canEdit;
  const canView = !loadingp && permissions.includes("view-user");
  const handleUpdateUser = (userId: string) => {
    router.push(`/users/update/${userId}`);
  };
  const handleViewUser = (userId: string) => {
    router.push(`/users/show/${userId}`);
  };
  useEffect(() => {
    if (user && user.service_id) {
      setserviceSelected(user.service_id);
    }
  }, [user]);

  const router = useRouter();

  useEffect(() => {
    async function fetchUsers() {
      setLoading(true);
      //console.log("selected ", selectedService);
      const [ServicesRes, result] = await Promise.all([
        listServiceAction(),
        listUsersAction(currentPage, perPage, {
          service_id: selectedService,
        }),
      ]);

      const ServicesData = ServicesRes.data.data;
      setAllServices(ServicesData);

      if (result.success && Array.isArray(result.data.data)) {
        setUsers(result.data.data);
        setFilteredUsers(result.data.data);
        setTotalPages(result.data.meta.last_page);
      } else {
        setError(result.error || "Invalid data received.");
      }

      setLoading(false);
    }
    fetchUsers();
  }, [currentPage, perPage, selectedService]);

  // Filter users based on search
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
  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };
  const handleDeleteUser = async (userId: string) => {
    setLoading(true);
    const result = await deleteUserAction(userId);

    if (result.success) {
      const updatedUsers = users.filter((user) => user.id !== Number(userId));
      setUsers(updatedUsers);
      setFilteredUsers(updatedUsers); // Mise à jour correcte

      setUserToDelete(null); // Fermer le modal après suppression
      setOpenSuccessDialog(true);
    } else {
      setError(result.error || "An error occurred.");
    }
    setLoading(false);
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
    setUserToDelete,
    setOpenDeleteDialog,
    setOpenSuccessDialog,
    userToDelete,
    openDeleteDialog,
    openSuccessDialog,

    canEdit,
    canDelete,
    canView,
    actor_id,
    actor,
    canDeleteOnly,
    canEditOnly,
    showOnly,
    showActionsColumn,
    handleViewUser,
    currentPage,
    setPerPage,
    totalPages,
    perPage,
    allServices,
    setserviceSelected,
    selectedService,
    setCurrentPage,
    nextPage,
    prevPage,
  };
}

export function useUpdateUser() {
  const { id } = useParams();
  const stringId = id as string;
  const router = useRouter();
  const [allServices, setAllServices] = useState<Service[]>([]);
  const [allRoles, setAllRoles] = useState<RoleData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // React Hook Form avec validation Zod
  const {
    setValue, // Ajout de setValue pour modifier la valeur sélectionnée
    watch, // Permet de suivre la valeur du service sélectionné
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<UserData>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      registration_number: "",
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
          getUserByIdAction(stringId),
          listRolesAction(),
          listServiceAction(),
        ]);
        const serviceData = servicesRes.data.data;
        const userData = userRes.data.data;

        const rolesData = rolesRes.data.data;

        // Récupérer les anciennes valeurs
        setValue("firstname", userData.firstname);
        setValue("registration_number", userData.registration_number);
        setValue("lastname", userData.lastname);
        setValue("position", userData.position);
        setValue("service_id", userData.service_id);
        //console.log("User service_id récupéré :", userData.service_id);

        setValue("email", userData.email);
        setValue(
          "roles",
          userData.roles.map((role: Role) => role.id)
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
  }, [id, setValue, stringId]);

  async function onSubmit(data: UserData) {
    try {
      //console.log("call Update", data);

      const response = await updateUserAction(stringId, data);

      if (response.success) {
        //console.log("✅ Mise à jour réussie :", response.data);
        router.push("/users");
      } else {
        console.error("❌ Erreur lors de la mise à jour :", response.error);
      }
    } catch (err) {
      console.error("❌ Erreur dans onSubmit :", err);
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
    isSubmitting,
    errors,
  };
}
export function useUpdateProfile() {
  const router = useRouter();
  const [allServices, setAllServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { refreshUser } = useAuth();

  // React Hook Form avec validation Zod
  const {
    setValue, // Ajout de setValue pour modifier la valeur sélectionnée
    watch, // Permet de suivre la valeur du service sélectionné
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<UserData>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      registration_number: "",
      firstname: "",
      lastname: "",
      position: "",
      service_id: undefined,
      email: "",
    },
  });

  const selectedService = watch("service_id");

  useEffect(() => {
    async function fetchData() {
      try {
        const [profileRes, servicesRes] = await Promise.all([
          checkSession(),
          listServiceAction(),
        ]);
        const serviceData = servicesRes.data.data;
        const profileData = profileRes;
        console.log("Profile data reçu :", profileData);
        console.log("service_id récupéré :", profileData?.service_id);

        // Récupérer les anciennes valeurs
        setValue("registration_number", profileData?.registration_number);
        setValue("firstname", profileData?.firstname ?? "");
        setValue("lastname", profileData?.lastname ?? "");
        setValue("position", profileData?.position ?? "");
        setValue("service_id", profileData?.service_id ?? 0);
        //console.log("User service_id récupéré :", userData.service_id);

        setValue("email", profileData?.email ?? "");

        setAllServices(serviceData);
      } catch (err) {
        console.error("Erreur lors du chargement des données :", err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [setValue]);

  async function onSubmit(data: UserData) {
    try {
      console.log("call Update", data);

      const response = await UpdateProfileAction(data);
      refreshUser();

      if (response?.success) {
        //console.log("✅ Mise à jour réussie :", response.data);
        router.push("/users/MyProfile");
      } else {
        console.log("❌ Erreur lors de la mise à jour :");
      }
    } catch (err) {
      console.error("❌ Erreur dans onSubmit :", err);
    }
  }

  return {
    register,
    handleSubmit,
    onSubmit,
    setValue,
    isLoading,
    allServices,
    selectedService,
    isSubmitting,

    errors,
  };
}
