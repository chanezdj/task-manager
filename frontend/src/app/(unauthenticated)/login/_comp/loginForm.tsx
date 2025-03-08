"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLogin } from "@/hooks/useLogin"; // Adapte le chemin d'importation selon la structure de ton projet

import {
  signInSchema,
  SignInFormInputs,
} from "@/app/(unauthenticated)/login/model";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/input";
import { Mail, Eye, EyeOff, Loader2 } from "lucide-react"; // Import des icônes Eye et EyeOff
import AuthForm from "../../_comp/authform"; // Utilisation du chemin relatif correct

export default function LoginForm() {
  const { handleLogin, error, loading } = useLogin();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormInputs>({
    resolver: zodResolver(signInSchema),
  });

  const onSubmit = (data: SignInFormInputs) => {
    handleLogin(data.email, data.password);
  };

  return (
    <AuthForm formType="login">
      {error && <p className="text-red-500 text-sm  p-2 rounded"> ⚠️{error}</p>}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="relative">
          <Input
            {...register("email")}
            placeholder="Email"
            error={errors.email?.message}
          />
          <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500" />
          {errors.email && (
            <p className="text-red-500 text-sm absolute bottom-[-20px] left-0">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="relative">
          <Input
            {...register("password")}
            type={showPassword ? "text" : "password"} // Alterne entre 'text' et 'password'
            placeholder="Password"
            error={errors.password?.message}
          />
          {/* Icône pour basculer la visibilité du mot de passe */}
          <div
            className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? (
              <Eye className="text-red-500" />
            ) : (
              <EyeOff className="text-red-500" />
            )}
          </div>
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-red-500 text-white hover:bg-red-600"
        >
          {loading ? <Loader2 className="animate-spin mx-auto" /> : "Sign In"}
        </Button>
      </form>
    </AuthForm>
  );
}
