"use client";

import { useEffect, useState } from "react";
import { checkSession } from "@/actions/auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AtSign, Briefcase, Users, Key, Shield, Lock } from "lucide-react";

export default function ProfileDetails() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const profile = await checkSession();
        setUser(profile);
      } catch (error) {
        console.error("Error fetching profile", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <p className="text-center text-gray-500">Loading...</p>;

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-6">
      <Card className="w-full max-w-3xl bg-white shadow-lg border border-gray-200 rounded-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-gray-800">My Profile</CardTitle>
          <p className="text-lg text-gray-600">{user?.firstname} {user?.lastname}</p>
        </CardHeader>

        <CardContent className="p-8 space-y-6 text-gray-800">
          <p className="flex items-center gap-3">
            <Users className="text-blue-600" size={22} />
            <span className="font-bold">Registration Number:</span> {user?.registration_number}
          </p>
          <p className="flex items-center gap-3">
            <Briefcase className="text-green-600" size={22} />
            <span className="font-bold">Position:</span> {user?.position ?? "No position"}
          </p>
          <p className="flex items-center gap-3">
            <AtSign className="text-red-600" size={22} />
            <span className="font-bold">Email:</span> {user?.email}
          </p>
          <p className="flex items-center gap-3">
            <Key className="text-purple-600" size={22} />
            <span className="font-bold">Service:</span> {user?.service?.name ?? "Not assigned"}
          </p>
          <p className="flex items-center gap-3">
            <Shield className="text-yellow-600" size={22} />
            <span className="font-bold">Roles:</span> {user?.roles?.length > 0 ? user.roles.map((role: any) => role.name).join(", ") : "No roles assigned"}
          </p>
          
          {/* Permissions en dernier avec alignement sur la même ligne que le titre */}
          <p className="flex items-start gap-3">
  <Lock className="text-gray-600 mt-1" size={22} />
  <span className="font-bold">Permissions:</span>
  <span className="text-gray-800 flex-1 break-words">
    {user?.permissions?.length > 0 ? user.permissions.join(", ") : "No permissions assigned"}
  </span>
</p>

        </CardContent>
      </Card>
    </div>
  );
}
