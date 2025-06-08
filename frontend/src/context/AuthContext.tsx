"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { checkSession, UserSession } from "@/actions/auth";
import { usePathname } from "next/navigation";

const AuthContext = createContext<{
  user: UserSession | null;
  permissions: string[];
  hasPermission: (permission: string) => boolean;
  loadingp: boolean;
  refreshUser: () => Promise<void>;
} | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserSession | null>(null);
  const [permissions, setPermissions] = useState<string[]>([]);
  const [loadingp, setLoadingp] = useState(true);
  const pathname = usePathname();

  // Fonction pour récupérer l'utilisateur et ses permissions
  const fetchUser = useCallback(async () => {
    try {
      setLoadingp(true);
      const data = await checkSession();
      if (data) {
        // console.log(data);
        setUser(data);
        setPermissions(
          Array.isArray(data.permissions)
            ? data.permissions
            : Object.values(data.permissions)
        );
      } else {
        setUser(null);
        setPermissions([]);
      }
    } catch (error) {
      console.error("Erreur lors de la récupération de l'utilisateur :", error);
    } finally {
      setLoadingp(false);
    }
  }, []);

  // Fonction pour rafraîchir l'utilisateur après une action
  const refreshUser = useCallback(async () => {
    await fetchUser();
  }, [fetchUser]);

  // Charger la session au montage et après un changement de page
  useEffect(() => {
    fetchUser();
  }, [fetchUser, pathname]);

  const hasPermission = useCallback(
    (permission: string) => permissions.includes(permission),
    [permissions]
  );

  return (
    <AuthContext.Provider
      value={{ user, permissions, hasPermission, loadingp, refreshUser }}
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
