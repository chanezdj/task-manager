import { z } from "zod";

// Define validation schema with Zod
export const ActivitySchema = z
  .object({
    title: z.string().min(1, "Title is required"),
    description: z.string().optional(),
    start_date: z.string().min(1, "Start date is required"),
    due_date: z.string().min(1, "Due date is required"),
    end_date: z.string().nullable().optional(),
    launch_date: z.string().nullable().optional(),
    status_id: z.number(),
    service_id: z.number(),
    type_activity_id: z.number(),
  })
  .refine((data) => new Date(data.due_date) >= new Date(data.start_date), {
    message: "Start date should be before or equal to the due date",
    path: ["due_date"], // Attach the error to the "due_date" field
  });

// Define TypeScript type based on schema
export type ActivityData = z.infer<typeof ActivitySchema>;
