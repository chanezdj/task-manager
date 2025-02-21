import { z } from "zod";


export const signInSchema= z.object({
    email:z.string().email("EInvalid email addres"),
    password : z.string(),
})




export type SignInFormInputs=z.infer<typeof signInSchema>;