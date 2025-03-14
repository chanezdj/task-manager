import { z } from "zod";

export const StatusSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters long"),
  // description: z.string().optional(), // Suppression de la description
});

export type StatusData = z.infer<typeof StatusSchema>;
