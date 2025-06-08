"use client";

import { useEffect, useState } from "react";
import { checkSession } from "@/actions/auth";
import { getUserByIdAction } from "@/actions/users";
import DetailsCard from "@/components/DetailCard";
import { Briefcase, Users, Key, Shield, Lock } from "lucide-react";
import { User } from "../model"; // Assure-toi que ce chemin pointe bien vers le type User

interface UserDetailsProps {
  userId?: number | null;
}

export default function UserCard({ userId = null }: UserDetailsProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const permissions = user?.permissions ?? [];
  const roles = user?.roles ?? [];
  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const profile = userId
          ? await getUserByIdAction(userId)
          : await checkSession();
        setUser((profile?.data?.data as User) || (profile as User));
      } catch (error) {
        console.error("Erreur lors de la récupération des informations", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [userId]);

  if (loading) return <p className="text-center text-gray-500">Loading...</p>;
  if (!user)
    return <p className="text-center text-gray-500">User Not found.</p>;

  const details = [
    {
      icon: Users,
      label: "Reg. Number",
      value: user.registration_number,
      color: "text-blue-600",
    },
    {
      icon: Briefcase,
      label: "Position",
      value: user.position ?? "No position",
      color: "text-green-600",
    },
    {
      icon: Key,
      label: "Service",
      value: user.service?.name ?? "Not assigned",
      color: "text-purple-600",
    },
    {
      icon: Shield,
      label: "Roles",
      value:
        roles?.length > 0
          ? roles.map((role) => role.name).join(", ")
          : "No roles assigned",
      color: "text-yellow-600",
    },
  ];

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 p-6">
      <DetailsCard
        title={`${user.firstname} ${user.lastname}`}
        description={user.email}
        avatarUrl={user?.avatar || "/default-avatar.png"}
        avatarFallback={
          (user.firstname?.charAt(0) || "") + (user.lastname?.charAt(0) || "")
        }
        details={details}
      >
        <div>
          <hr className="my-6 border-t-2 border-gray-300 dark:border-gray-600 mt-4" />
        </div>
        {/* Permissions */}
        <div className="w-full border-gray-300 dark:border-gray-700 pt-4 mt-4">
          <p className="flex items-center gap-3 text-lg font-bold text-gray-900 dark:text-gray-100">
            <Lock className="text-gray-600 dark:text-gray-400" size={22} />{" "}
            Permissions
          </p>

          {permissions.length > 0 ? (
            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 w-full">
              {permissions.map((permission, index) => (
                <div
                  key={index}
                  className="bg-gray-100 dark:bg-gray-700 p-2 rounded-md shadow-sm text-center w-full"
                >
                  {permission}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400">
              No permissions assigned
            </p>
          )}
        </div>
      </DetailsCard>
    </div>
  );
}
