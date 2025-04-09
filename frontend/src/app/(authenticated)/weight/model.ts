// src/app/(your-path)/weights/model.ts
import { z } from "zod";

export const WeightSchema = z.object({
  name: z.string().min(3, "Le nom doit contenir au moins 3 caractères"),
  color: z.string().min(1, "La couleur est requise"),
  from: z.coerce.number().int().nonnegative("Le champ 'from' doit être un entier positif"),
  to: z.coerce.number().int().nonnegative("Le champ 'to' doit être un entier positif"),
  
});

export type WeightData = z.infer<typeof WeightSchema>;
