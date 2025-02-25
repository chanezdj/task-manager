"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import {  userSchema,Role,UserData } from "@/lib/definitions/ModelUser";
import { zodResolver } from "@hookform/resolvers/zod";
import { listRolesAction, updateUserAction, getUserByIdAction, deleteUserAction } from "@/actions/users";



export function useUserActions() {
    const router = useRouter();

    const handleShowUser = (id: number) => {
        router.push(`/users/show/${id}`);
    };

    const handleUpdateUser = (id: number) => {
        router.push(`/users/update/${id}`);
    };

    const handleDeleteUser = async (id: number) => {
        const isConfirmed = window.confirm("Are you sure you want to delete this user?");
        if (isConfirmed) {
          try {
            await deleteUserAction(id);
            alert("User successfully deleted!");
            router.push("/users"); // Redirige vers la liste après suppression
          } catch (err) {
            console.error("Error deleting user:", err);
            alert("An error occurred while deleting the user.");
          }
        }
      };

    return { handleShowUser, handleUpdateUser, handleDeleteUser };
}
export function useUpdateUser() {
    const { id } = useParams();
    const router = useRouter();
  
    const [allRoles, setAllRoles] = useState<Role[]>([]);
    const [isLoading, setIsLoading] = useState(true);
  
    // React Hook Form avec validation Zod
    const {
      register,
      handleSubmit,
      setValue,
      watch,
      formState: { errors },
    } = useForm<UserData>({
      resolver: zodResolver(userSchema),
      defaultValues: {
        email: "",
        roles: [],
      },
    });
  
    const selectedRoles = watch("roles");
  
    useEffect(() => {
      async function fetchData() {
        try {
          const [userRes, rolesRes] = await Promise.all([
            getUserByIdAction(id),
            listRolesAction(),
          ]);
  
          const userData = userRes.data.data;
          const rolesData = rolesRes.data.data;
  
          setValue("email", userData.email);
          setValue("roles", userData.roles.map((role) => role.id));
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
        await updateUserAction(id, data);
        router.push("/users");
      } catch (err) {
        console.error("Erreur lors de la mise à jour :", err);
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
      errors,
    };
  }