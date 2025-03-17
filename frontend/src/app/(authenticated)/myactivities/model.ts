import { z } from "zod";

// Définition du schéma de validation avec Zod
export const ActivitySchema = z.object({
  id: z.number(),
  title: z.string().min(1, "Le titre est obligatoire"),
  description: z.string().min(1, "La description est obligatoire"),
  start_date: z.string().datetime().optional(),
  due_date: z.string().datetime().optional(),
  status: z.string().min(1, "Le statut est obligatoire"), // Suppression de l'énumération, mais rendu obligatoire
  created_at: z.string().datetime(),
});

// Définition du type TypeScript basé sur le schéma Zod
export type Activity = z.infer<typeof ActivitySchema>;
