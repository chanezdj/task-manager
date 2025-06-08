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
export type ActivityDetailsType = {
  id: number;
  title: string;
  description: string;
  start_date: string;
  due_date: string;
  end_date: string;
  launch_date: string;
  created_at: string;
  updated_at: string;
  mandays: number;
  type_activity: { name: string };
  service: { id: number; name: string };
  status: { id: number; name: string; color: string };
  weight: { id: number; name: string; color: string }; //peut etre null
};
