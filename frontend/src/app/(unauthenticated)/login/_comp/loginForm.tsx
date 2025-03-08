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
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-32">
        {error && (
          <p className="text-red-500 text-sm  mb-4">
             {error}
          </p>
        )}

        <div className="relative">
          {errors.email && (
            <p className="text-red-500 text-sm mb-1">{errors.email.message}</p>
          )}
          <Input
            {...register("email")}
            placeholder="Email"
            className="border border-gray-200 w-full px-3 py-2 rounded-md"
          />
          <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500" />
        </div>

        <div className="relative">
          {errors.password && (
            <p className="text-red-500 text-sm mb-1">{errors.password.message}</p>
          )}
          <Input
            {...register("password")}
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="border border-gray-200 w-full px-3 py-2 rounded-md"
          />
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
