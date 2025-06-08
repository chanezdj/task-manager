import { z } from "zod";

// Définition du modèle Role
// export const roleSchema = z.object({
//   id: z.number(),
//   name: z.string(),
// });

// Définition du modèle User avec un tableau de rôles (tableau d'IDs uniquement)

export const userSchema = z.object({
  id: z.number().optional(),
  registration_number: z.string().optional(),
  firstname: z.string().min(1, "First name is required"),
  lastname: z.string().min(1, "Last name is required"),
  position: z.string().min(1, "Position is required"),
  service_id: z.number(),
  email: z.string().email("Invalid email address"),

  roles: z.array(z.number()).optional(),
});

export type UserData = z.infer<typeof userSchema>;

// // Types TypeScript
// export type Role = z.infer<typeof roleSchema>;

export const roleSchema = z.object({
  id: z.number().optional(), // L'ID est optionnel pour éviter les erreurs
  name: z.string().min(1, "Le nom est requis"),
  permissions: z
    .array(z.number())
    .min(1, "Sélectionnez au moins une permission."),
});

// Type TypeScript pour le rôle
export type RoleData = z.infer<typeof roleSchema>;
