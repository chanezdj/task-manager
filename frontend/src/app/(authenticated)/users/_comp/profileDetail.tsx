"use client";

import { useEffect, useState } from "react";
import { checkSession } from "@/actions/auth";
import { getUserByIdAction } from "@/actions/users";
import DetailsCard from "@/components/DetailCard";
import { AtSign, Briefcase, Users, Key, Shield } from "lucide-react";

interface UserDetailsProps {
  userId?: number | null;
}

export default function UserCard({ userId = null }: UserDetailsProps) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const profile = userId ? await getUserByIdAction(userId) : await checkSession();
        setUser(profile?.data?.data || profile);
      } catch (error) {
        console.error("Erreur lors de la récupération des informations", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [userId]);

  if (loading) return <p className="text-center text-gray-500">Loading...</p>;
  if (!user) return <p className="text-center text-gray-500">User Not found.</p>;

  const details = [
    { icon: Users, label: "Reg. Number", value: user.registration_number, color: "text-blue-600" },
    { icon: Briefcase, label: "Position", value: user.position ?? "No position", color: "text-green-600" },
    { icon: Key, label: "Service", value: user.service?.name ?? "Not assigned", color: "text-purple-600" },
    { icon: Shield, label: "Roles", value: user.roles?.length > 0 ? user.roles.map((role: any) => role.name).join(", ") : "No roles assigned", color: "text-yellow-600" }
  ];

  return (
    <DetailsCard
      title={`${user.firstname} ${user.lastname}`}
      description={user.email}
      avatarUrl={user?.avatar || "/default-avatar.png"}
      avatarFallback={(user.firstname?.charAt(0) || "") + (user.lastname?.charAt(0) || "")}
      details={details}
      permissions={user.permissions}
    />
  );
}
