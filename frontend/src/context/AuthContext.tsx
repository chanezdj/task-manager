"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { checkSession } from "@/actions/auth";

const AuthContext = createContext<{ user: any; permissions: string[] } | null>(
  null
);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState(null);
  const [permissions, setPermissions] = useState<string[]>([]);

  useEffect(() => {
    async function fetchUser() {
      const data = await checkSession();
      if (data) {
        setUser(data);

        setPermissions(data.permissions || []);
      }
      //    else {
      //     console.log("no data ");
      //   }
    }
    fetchUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, permissions }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
