"use client";

import { useAuth } from "@/context/AuthContext";
import { logoutAction } from "@/actions/auth";
import Button from "@/components/ui/Buttonl";
import { useState } from "react";

export default function Dashboard() {
  const { user, loadingp } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await logoutAction();
  };

  if (loadingp) return <p>Loading...</p>; // ✅ Utilisation de loadingp

  return user ? (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold">
        Bonjour, {user.firstname || user.email} !
      </h1>
      <p>Bienvenue sur votre tableau de bord.</p>
      <Button
        onClick={handleLogout}
        loading={isLoggingOut}
        className="px-4 py-2 rounded mt-4"
        label="Logout"
      />
    </div>
  ) : null;
}
