import { z } from "zod";

export const dashboardUserSchema = z.object({
  id: z.number(),
  firstname: z.string(),
  lastname: z.string(),
  email: z.string().email(),
  service_id: z.number().optional(),
  position: z.string().optional(),
  roles: z.array(z.object({ id: z.number(), name: z.string() })), // Ici on garde { id, name }
});

export type DashboardUserData = z.infer<typeof dashboardUserSchema>;
