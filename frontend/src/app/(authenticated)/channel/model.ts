// model.ts
import { z } from "zod";

// Définition du modèle pour les données d'un canal
export const ChannelSchema = z.object({
  name: z.string().min(1, "Le nom du canal est requis"),
});

export type ChannelData = z.infer<typeof ChannelSchema>;
