import { z } from "zod";

// Définition du modèle User avec Zod
export const userSchema = z.object({
    id: z.number(),
    email: z.string().email(),
     name: z.string().optional(),
     role: z.string().optional(),
});

// Définition du type TypeScript basé sur le schéma
export type User = z.infer<typeof userSchema>;
