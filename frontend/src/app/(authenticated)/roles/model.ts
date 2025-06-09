export type User = {
  id: number;
  email: string;
  roles: string[];
};

import { z } from "zod";

// Schéma de validation avec Zod
export const userSchema = z.object({
  email: z.string().email("Adresse e-mail invalide."),
  roles: z.array(z.number()).min(1, "Sélectionnez au moins un rôle."),
});

// Type TypeScript basé sur le schéma Zod
export type UserData = z.infer<typeof userSchema>;
export type Role = {
  id: number;
  name: string;
  permissions: Permissions[];
};
export type Permissions = {
  description: string;
  id: number;
  name: string;

  display_name?: string;
};
