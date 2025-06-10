import { z } from "zod";
import { ChannelType } from "../channel/model";
import { PriorityType } from "../priority/model";
import { StatusType } from "../status/model";

export const taskSchema = z
  .object({
    title: z.string().min(1, "Le titre est requis"),
    description: z.string().nullable(),
    start_date: z.string().min(1, "Start date is required"),
    due_date: z.string().min(1, "Due date is required"),
    end_date: z.string().nullable().optional(),

    status_id: z.number().int().positive("Le statut est requis"),
    priority_id: z.number().optional(),
    user_id: z.number().int().positive("L'utilisateur est requis"),
    activity_id: z.number().int().positive("L'activité est requise"),
    channels: z.array(z.number()).optional(),
    progress: z.number().min(0).max(100).optional(),
    mandays: z.number().min(0).max(1000).optional(),
  })
  .refine((data) => new Date(data.due_date) >= new Date(data.start_date), {
    message: "Start date should be before or equal to the due date",
    path: ["due_date"], // Attach the error to the "due_date" field
  })
  .refine(
    (data) =>
      data.end_date === null ||
      data.end_date === undefined ||
      new Date(data.end_date) >= new Date(data.start_date),
    {
      message: "End date must be after or equal to start date",
      path: ["end_date"],
    }
  );

export type TaskData = z.infer<typeof taskSchema>;
export type TaskType = {
  id: number;
  title: string;
  description: string | null;
  start_date: string | null; // date au format ISO ou null
  due_date: string | null;
  end_date: string | null;
  mandays: number | null;
  progress: number | null;

  user?: {
    id: number;
    firstname: string;
    lastname: string;
  } | null;

  status?: StatusType | null;

  priority?: PriorityType | null;

  activity?: {
    id: number;
    title: string;
    description: string | null;
    start_date: string | null;
    due_date: string | null;
    type_activity?: {
      id: number;
      name: string;
    } | null;
    service_id?: number | null;
  } | null;

  channels?: ChannelType[] | null;

  users_history?: {
    id: number;
    firstname: string;
    lastname: string;
    email: string;
    assigned_at: string;
  }[];

  statuses_history?: {
    id: number;
    name: string;
    changed_at: string;
  }[];

  priorities_history?: {
    id: number;
    name: string;
    changed_at: string;
  }[];
};
