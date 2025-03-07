import { z } from "zod";

// Définition du schéma de validation avec Zod
export const ActivitySchema = z.object({
  name: z.string().min(1, "Le nom de l'activité est requis"),
});

// Définition du type TypeScript basé sur le schéma
export type ActivityData = z.infer<typeof ActivitySchema>;
