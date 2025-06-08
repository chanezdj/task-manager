import { z } from "zod";

// ----- Interfaces typescript -----

export interface RoleData {
  id: number;
  name: string;
}

export interface User {
  id: number;
  registration_number: string;
  firstname: string;
  lastname: string;
  email: string;
  position?: string;
  avatar?: string;
  service_id: number;

  service?: {
    id: number;
    name: string;
  };

  roles?: RoleData[];

  permissions?: string[];
}

// ----- Schéma Zod pour validation de formulaire -----

export const userSchema = z.object({
  email: z.string().email("Adresse e-mail invalide."),
  roles: z.array(z.number()).min(1, "Sélectionnez au moins un rôle."),
});

// Type dérivé pour formulaire ou update
export type UserData = z.infer<typeof userSchema>;
