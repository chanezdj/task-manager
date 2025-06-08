// model.ts
import { z } from "zod";

// Définition du modèle pour les données d'un canal
export const ChannelSchema = z.object({
  id: z.number().optional(),
  name: z.string().min(1, "Le nom du canal est requis"),
});

export type ChannelData = z.infer<typeof ChannelSchema>;
export type ChannelType = {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
};
