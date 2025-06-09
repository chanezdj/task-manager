import { z } from "zod";

export const StatusSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters long"),
  color: z.string(),
});

export type StatusData = z.infer<typeof StatusSchema>;
export type StatusType = StatusData & {
  id: number; // Garantit que l'id est présent et de type number
  created_at: string;
  updated_at: string;
};
