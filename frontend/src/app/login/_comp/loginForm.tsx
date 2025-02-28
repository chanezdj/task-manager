"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema, SignInFormInputs } from "@/app/login/model";
import { useLogin } from "@/app/login/view-model";
import EmailInput from "@/components/ui/inputs/EmailInput";
import PasswordInput from "@/components/ui/inputs/PasswordInput";
import AuthImage from "@/components/ui/AuthImage";
import DjezzyLogo from "@/components/ui/DjezzyLogo";
import Link from "next/link";
import Button from "@/components/ui/Buttonl";


export default function LoginForm() {
    const { handleLogin, error, loading } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormInputs>({
    resolver: zodResolver(signInSchema),
  });

  // Fonction exécutée lors de la soumission du formulaire
  const onSubmit = (data: SignInFormInputs) => {
    handleLogin(data.email, data.password);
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
          <DjezzyLogo />

          <h2 className="text-2xl font-bold mb-4 mt-10">SIGN IN</h2>
          <p className="text-gray-500 text-sm mb-6">
            Sign in to continue to our application
          </p>
          {error && <p className="text-red-500">{error}</p>}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email Input */}
            <EmailInput {...register("email")} error={errors.email?.message} />
            
            {/* Password Input */}
            <PasswordInput {...register("password")} error={errors.password?.message} />
           
            {/* Bouton de soumission */}
            <Button type="submit" label={"Sign In"} loading={loading} disabled={loading}  className="w-full"/>
          </form>

          <div className="text-sm text-gray-600 mt-2">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-red-500 hover:underline">
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
