//import { z } from "zod";

// Schéma principal des notifications
// export const NotificationSchema = z.object({
//   id: z.string(),
//   data: z.object({
//     title: z.string().min(3, "Le titre est requis"),
//     message: z.string().min(5, "Le message est requis"),
//     url: z.string().url().optional(),
//   }),
//   created_at: z.string().datetime(),
// });

// Type TypeScript dérivé du schéma Zod
//export type Notification = z.infer<typeof NotificationSchema>;
export type Notification = {
  id: string;
  read_at: string | null;
  created_at: string;
  data: {
    title: string;
    message: string;
    url?: string;
  };
};
