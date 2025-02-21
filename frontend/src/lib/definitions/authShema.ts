import { z } from "zod";


// Schéma de validation pour la connexion (Sign In)
export const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// Schéma de validation pour l'inscription (Sign Up)
export const signUpSchema = z
  .object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Confirm password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

// Types des entrées du formulaire
export type SignInFormInputs = z.infer<typeof signInSchema>;
export type SignUpFormInputs = z.infer<typeof signUpSchema>;
