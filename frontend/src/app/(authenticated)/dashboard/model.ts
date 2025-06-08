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

interface WeightData {
  name: string;
  total: number;
  color: string;
}

export type ByTypeWeightData = {
  SR: WeightData[];
  PROJECT: WeightData[];
  OTHERS: WeightData[];
};
export type User = {
  id: number;
  firstname: string;
  lastname: string;
};
export type Task = {
  id?: number;
  name?: string;
  start?: string;
  end_date?: string;
  due_date?: string;
  launch_date?: string;
  color?: string;
  status?: string;
};
