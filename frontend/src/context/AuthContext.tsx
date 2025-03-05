"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { checkSession } from "@/actions/auth";

const AuthContext = createContext<{
  user: any;
  permissions: string[];
  hasPermission: (permission: string) => boolean;
  loadingp: boolean;
} | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState(null);
  const [permissions, setPermissions] = useState<string[]>([]);
  const [loadingp, setLoadingp] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      try {
        const data = await checkSession();
        if (data) {
          setUser(data);
          const userPermissions = Array.isArray(data.permissions)
            ? data.permissions
            : Object.values(data.permissions);

          setPermissions(userPermissions || []);
          console.log("Permissions de l'utilisateur :", userPermissions);
        } else {
          console.log("Aucune donnée utilisateur.");
        }
      } catch (error) {
        console.error(
          "Erreur lors de la récupération de l'utilisateur :",
          error
        );
      } finally {
        setLoadingp(false);
      }
    }
    fetchUser();
  }, []);

  const hasPermission = (permission: string) =>
    permissions.includes(permission);

  return (
    <AuthContext.Provider
      value={{ user, permissions, hasPermission, loadingp }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
