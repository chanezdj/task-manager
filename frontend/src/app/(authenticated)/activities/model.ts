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
    path: ["due_date"],
  })
  // Contrainte: end_date >= start_date (si end_date est fourni)
  .refine(
    (data) =>
      data.end_date === null ||
      data.end_date === undefined ||
      new Date(data.end_date) >= new Date(data.start_date),
    {
      message: "End date must be after or equal to start date",
      path: ["end_date"],
    }
  )
  // Contrainte: launch_date >= end_date (si les deux dates sont fournies)
  .refine(
    (data) =>
      // Skip si end_date n'est pas fourni
      data.end_date === null ||
      data.end_date === undefined ||
      // Skip si launch_date n'est pas fourni
      data.launch_date === null ||
      data.launch_date === undefined ||
      // Vérification de la contrainte
      new Date(data.launch_date) >= new Date(data.end_date),
    {
      message: "Launch date must be after or equal to end date",
      path: ["launch_date"],
    }
  );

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
