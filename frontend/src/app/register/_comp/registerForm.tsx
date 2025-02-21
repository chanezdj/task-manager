"use client";


import { useRegister } from "@/app/register/view-model";
import EmailInput from "@/components/ui/inputs/EmailInput";
import PasswordInput from "@/components/ui/inputs/PasswordInput";
import AuthImage from "@/components/ui/AuthImage";
import DjezzyLogo from "@/components/ui/DjezzyLogo";

import Link from "next/link";
import Button from "@/components/ui/Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, SignUpFormInputs } from "@/app/register/model";



export default function RegisterForm() {

    const { handleRegister, error,loading } = useRegister();

    const {
        register,
        handleSubmit,
        formState: { errors },
      } = useForm<SignUpFormInputs>({
        resolver: zodResolver(signUpSchema),
      });
    
      // Fonction exécutée lors de la soumission
      const onSubmit = (data:SignUpFormInputs) => {
        handleRegister(data.email, data.password, data.confirmPassword);
      };

    return (
        <main className="h-screen flex items-center justify-center">

             <div className="flex w-[900px] border border-gray-300 shadow-lg rounded-lg overflow-hidden bg-white">
                {/* Image à gauche */}
                <div className="w-1/2 flex items-center justify-center">
                    <AuthImage />
                </div>
               {/* Formulaire à droite */}
                <div className="w-1/2 p-8 relative flex flex-col justify-center">
                    <DjezzyLogo/>
                    <h2 className="text-2xl font-bold mb-4 mt-10">SIGN UP</h2>
                    <p className="text-gray-500 text-sm mb-6">Create an account to access the platform</p>
                    {error && <p className="text-red-500 text-sm">{error}</p>}

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <EmailInput {...register("email")} error={errors.email?.message}/>
                        
                        <PasswordInput {...register("password")}error={errors.password?.message}/>
                      
                        <PasswordInput {...register("confirmPassword")}error={errors.confirmPassword?.message}  />
                       
                        <Button  type="submit"  label={"Sign Up"} loading={loading} disabled={loading} className="w-full"/>
                    </form>
                    <div className="text-sm text-gray-600 mt-2">
                    Already have an account?<Link href="/login" className="text-red-500 hover:underline"> Sign In</Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
