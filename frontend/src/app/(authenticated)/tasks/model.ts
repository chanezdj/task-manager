import { z } from "zod";

export const taskSchema = z
  .object({
    title: z.string().min(1, "Le titre est requis"),
    description: z.string().nullable(),
    start_date: z.string().min(1, "Start date is required"),
    due_date: z.string().min(1, "Due date is required"),
    end_date: z.string().nullable().optional(),
    deadline: z.string().min(1, "deadline is required"),
    status_id: z.number().int().positive("Le statut est requis"),
    priority_id: z.number().int().positive("La priorité est requise"),
    user_id: z.number().int().positive("L'utilisateur est requis"),
    activity_id: z.number().int().positive("L'activité est requise"),
    channels: z.array(z.number()).optional(),
    progress: z.number().min(0).max(100).optional(),
  })
  .refine((data) => new Date(data.due_date) >= new Date(data.start_date), {
    message: "Start date should be before or equal to the due date",
    path: ["due_date"], // Attach the error to the "due_date" field
  });

export type TaskData = z.infer<typeof taskSchema>;
