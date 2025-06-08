import { z } from "zod";

// ✅ Schéma de validation Zod pour une TypeActivity
export const TypeActivitySchema = z.object({
  name: z.string().min(1, "Le nom de l'activité est requis"),
});
export type TypeActivityFormData = z.infer<typeof TypeActivitySchema>;

export type TypeActivity = {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
};
