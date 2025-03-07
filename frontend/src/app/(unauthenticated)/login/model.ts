import { z } from "zod";

export const signInSchema = z.object({
  email: z.string().email("Invalid email addres"),
  password: z.string(),
});

export type SignInFormInputs = z.infer<typeof signInSchema>;
