export type User = {
  id: number;
  registration_number: string;
  firstname: string;
  lastname: string;
  email: string;
  position: string;
  service?: {
    id: number;
    name: string;
  };
  roles: { id: number; name: string }[];
};

import { z } from "zod";

// Schéma de validation avec Zod
export const userSchema = z.object({
  email: z.string().email("Adresse e-mail invalide."),
  roles: z.array(z.number()).min(1, "Sélectionnez au moins un rôle."),
});

// Type TypeScript basé sur le schéma Zod
export type UserData = z.infer<typeof userSchema>;
