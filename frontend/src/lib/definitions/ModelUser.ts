
import { z } from "zod";

// Définition du modèle Role
// export const roleSchema = z.object({
//   id: z.number(),
//   name: z.string(),
// });

// Définition du modèle User avec un tableau de rôles (tableau d'IDs uniquement)

export const userSchema = z.object({
  email: z.string().email("Adresse e-mail invalide."),
  roles: z.array(z.number()).optional().default([]) // Accepte un tableau vide par défa  , // Un tableau d'IDs de rôles
});

// // Types TypeScript
// export type Role = z.infer<typeof roleSchema>;
export type UserData = z.infer<typeof userSchema>;

export const roleSchema = z.object({
  id: z.number().optional(), // L'ID est optionnel pour éviter les erreurs
  name: z.string().min(1, "Le nom est requis"),
  permissions: z.array(z.number()).min(1, "Sélectionnez au moins une permission."),
});

// Type TypeScript pour le rôle
export type RoleData = z.infer<typeof roleSchema>;
