"use client";

import { useRegister } from "@/app/(unauthenticated)/register/view-model";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import AuthImage from "@/components/ui/AuthImage";
import DjezzyLogo from "@/components/ui/DjezzyLogo";
import Link from "next/link";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  signUpSchema,
  SignUpFormInputs,
} from "@/app/(unauthenticated)/register/model";
import { useEffect, useState } from "react";
import { listServiceAction } from "@/actions/services";
import { Eye, EyeOff, Mail, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function RegisterForm() {
  const { handleRegister, error, loading } = useRegister();
  const [services, setServices] = useState<{ id: string; name: string }[]>([]);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    async function fetchServices() {
      const serviceList = await listServiceAction();
      const serviceData = serviceList.data.data;
      setServices(serviceData);
    }
    fetchServices();
  }, []);

  const {
    setValue,
    watch,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormInputs>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = (data: SignUpFormInputs) => {
    handleRegister(data);
  };

  return (
    <main className="h-screen flex items-center justify-center">
      <div className="flex w-[900px] border border-gray-300 shadow-lg rounded-lg overflow-hidden bg-white">
        <div className="w-1/2 flex items-center justify-center">
          <AuthImage />
        </div>
        <div className="w-1/2 p-8 relative flex flex-col justify-center">
          <DjezzyLogo />
          <h2 className="text-2xl font-bold mb-4 mt-10">SIGN UP</h2>
          <p className="text-gray-500 text-sm mb-6">
            Create an account to access the platform
          </p>
          {error && <p className="text-red-500 text-sm">{error}</p>}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input
                {...register("firstname")}
                placeholder="First Name"
                error={errors.firstname?.message}
              />
              <Input
                {...register("lastname")}
                placeholder="Last Name"
                error={errors.lastname?.message}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input
                {...register("registration_number")}
                placeholder="Registration Number"
                error={errors.registration_number?.message}
              />
              <Input
                {...register("position")}
                placeholder="Position"
                error={errors.position?.message}
              />
            </div>

            <Select onValueChange={(value) => setValue("service_id", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select a Service" />
              </SelectTrigger>
              <SelectContent>
                {services.map((service) => (
                  <SelectItem key={service.id} value={service.id.toString()}>
                    {service.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.service_id && (
              <p className="text-red-500 text-sm">
                {errors.service_id.message}
              </p>
            )}

            <div className="relative">
              <Input
                {...register("email")}
                placeholder="Email"
                error={errors.email?.message}
              />
              <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <Input
                  {...register("password")}
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  error={errors.password?.message}
                />
                {showPassword ? (
                  <EyeOff
                    onClick={() => setShowPassword(false)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500 cursor-pointer"
                  />
                ) : (
                  <Eye
                    onClick={() => setShowPassword(true)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500 cursor-pointer"
                  />
                )}
              </div>
              <div className="relative">
                <Input
                  {...register("confirmPassword")}
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  error={errors.confirm_password?.message}
                />
                {showConfirmPassword ? (
                  <EyeOff
                    onClick={() => setShowConfirmPassword(false)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500 cursor-pointer"
                  />
                ) : (
                  <Eye
                    onClick={() => setShowConfirmPassword(true)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500 cursor-pointer"
                  />
                )}
              </div>
            </div>

            {/* Bouton rouge avec animation de chargement */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-md text-white bg-red-500 hover:bg-red-600 transition disabled:opacity-50"
            >
              {loading && <Loader2 className="w-5 h-5 animate-spin" />}
              Sign Up
            </Button>
          </form>

          <div className="text-sm text-gray-600 mt-2">
            Already have an account?
            <Link href="/login" className="text-red-500 hover:underline">
              {" "}
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
