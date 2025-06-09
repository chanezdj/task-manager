import { z } from "zod";

export interface User {
  avatar: string | undefined;
  id: number;
  email: string;
  firstname: string;
  lastname: string;
  position: string;
}
export interface Service {
  id: number;
  name: string;
  users: User[];
}

export const serviceSchema = z.object({
  id: z.number().optional(),
  name: z.string().min(3, "name must be at least 3 characters"),
  users: z.array(z.number()).optional().default([]), // Accepte un tableau vide par défaut
});

// Type TypeScript
export type ServiceData = z.infer<typeof serviceSchema>;
