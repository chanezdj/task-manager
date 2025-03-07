"use client";

import { useEffect, useState } from "react";
import { checkSession } from "@/actions/auth";
import { getUserByIdAction } from "@/actions/users"; // Ajoute getUserById pour récupérer un user par ID
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AtSign, Briefcase, Users, Key, Shield, Lock } from "lucide-react";

interface UserDetailsProps {
  userId?: number | null; // Si null, récupère l'utilisateur authentifié
}

export default function UserDetails({ userId = null }: UserDetailsProps) {
  console.log("UserDetails reçoit userId:", userId);

  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        let profile;
        let userdata;
        if (userId) {
          userdata = await getUserByIdAction(userId);
          profile = userdata.data.data;
        } else {
          profile = await checkSession(); // Récupérer l'utilisateur authentifié
        }
        setUser(profile);
      } catch (error) {
        console.error("Error fetching user details", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [userId]);

  if (loading) return <p className="text-center text-gray-500">Loading...</p>;

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 p-6">
      <Card className="w-full max-w-3xl bg-white shadow-xl border border-gray-200 rounded-2xl">
        <CardHeader className="text-center flex flex-col items-center">
          <Avatar className="w-24 h-24 border-4 border-gray-200 shadow-md">
            <AvatarImage
              src={user?.avatar || "/default-avatar.png"}
              alt="Profile Picture"
            />
            <AvatarFallback>
              {user?.firstname?.charAt(0)}
              {user?.lastname?.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <CardTitle className="text-3xl font-bold text-gray-900 mt-4">
            {user?.firstname} {user?.lastname}
          </CardTitle>
          <p className="text-lg text-gray-600">{user?.email}</p>
        </CardHeader>

        <CardContent className="p-8 space-y-6 text-gray-800">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <p className="flex items-center gap-3">
              <Users className="text-blue-600" size={22} />
              <span className="font-bold">Reg. Number:</span>{" "}
              {user?.registration_number}
            </p>
            <p className="flex items-center gap-3">
              <Briefcase className="text-green-600" size={22} />
              <span className="font-bold">Position:</span>{" "}
              {user?.position ?? "No position"}
            </p>
            <p className="flex items-center gap-3">
              <Key className="text-purple-600" size={22} />
              <span className="font-bold">Service:</span>{" "}
              {user?.service?.name ?? "Not assigned"}
            </p>
            <p className="flex items-center gap-3">
              <Shield className="text-yellow-600" size={22} />
              <span className="font-bold">Roles:</span>{" "}
              {user?.roles?.length > 0
                ? user.roles.map((role: any) => role.name).join(", ")
                : "No roles assigned"}
            </p>
          </div>

          <div className="border-t pt-4">
            <p className="flex items-center gap-3 text-lg font-bold text-gray-900">
              <Lock className="text-gray-600" size={22} /> Permissions
            </p>
            {user?.permissions?.length > 0 ? (
              <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                {user.permissions.map((permission: string, index: number) => (
                  <div
                    key={index}
                    className="bg-gray-100 p-2 rounded-md shadow-sm text-center"
                  >
                    {permission}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No permissions assigned</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
