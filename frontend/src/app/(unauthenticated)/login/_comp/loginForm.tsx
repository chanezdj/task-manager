"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  signInSchema,
  SignInFormInputs,
} from "@/app/(unauthenticated)/login/model";
import { useLogin } from "@/app/(unauthenticated)/login/view-model";
import AuthImage from "@/components/ui/AuthImage";
import DjezzyLogo from "@/components/ui/DjezzyLogo";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/input";
import { Loader2, Mail, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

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
            <div className="relative">
              <Input
                type="email"
                placeholder="Email"
                {...register("email")}
                className="pr-12 border border-gray-300 rounded focus:border-black focus:outline-none"
              />
              <Mail className="absolute right-3 top-[45%] -translate-y-1/2 text-red-500 w-5 h-5" />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}
            </div>

            {/* Password Input */}
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                {...register("password")}
                className="pr-12 border border-gray-300 rounded focus:border-black focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
              {errors.password && (
                <p className="text-red-500 text-sm">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Bouton de soumission */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-red-500 text-white hover:bg-red-600"
            >
              {loading ? (
                <Loader2 className="animate-spin mx-auto" />
              ) : (
                "Sign In"
              )}
            </Button>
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
