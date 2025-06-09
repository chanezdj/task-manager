// model.ts

import { z } from "zod";

// Définition de la structure de la priorité avec Zod
export const PrioritySchema = z.object({
  name: z.string().min(1, { message: "Le nom de la priorité est requis." }),
});

// Type des données de priorité en TypeScript
export type PriorityData = z.infer<typeof PrioritySchema>;
export type PriorityType = {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
};
