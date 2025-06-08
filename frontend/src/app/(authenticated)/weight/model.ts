// src/app/(your-path)/weights/model.ts
import { z } from "zod";

export const WeightSchema = z.object({
  name: z.string().min(3, "The name must be at least 3 characters long"),
  color: z.string().min(1, "Color is required"),
  from: z.coerce
    .number()
    .int()
    .nonnegative("The 'from' field must be a positive integer"),
  to: z.coerce
    .number()
    .int()
    .nonnegative("The 'to' field must be a positive integer"),
});

// Type pour la création / modification (sans id)
export type WeightData = z.infer<typeof WeightSchema>;

// Type pour la lecture, avec id en plus
export type Weight = WeightData & {
  id: number;
};
