import { z } from "zod";

export interface Service {
  id: number;
  name: string;
  users: { email: string }[];
}

export const serviceSchema = z.object({
  name: z.string().min(3, "name must be at least 3 characters"),
  users: z.array(z.number()).optional().default([]), // Accepte un tableau vide par défaut
});

// Type TypeScript
export type ServiceData = z.infer<typeof serviceSchema>;
