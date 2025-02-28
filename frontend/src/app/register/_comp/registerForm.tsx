"use client";

import { useRegister } from "@/app/register/view-model";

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
import Button from "@/components/ui/Buttonl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, SignUpFormInputs } from "@/app/register/model";
import { useEffect, useState } from "react";
import { listServiceAction } from "@/actions/services";

export default function RegisterForm() {
  const { handleRegister, error, loading } = useRegister();
  const [services, setServices] = useState<{ id: string; name: string }[]>([]);

  useEffect(() => {
    async function fetchServices() {
      const serviceList = await listServiceAction();
      const serviceData = serviceList.data.data;
      console.log("services ", serviceList.data.data);
      setServices(serviceData);
    }
    fetchServices();
  }, []);

  const {
    setValue, // Ajout de setValue pour modifier la valeur sélectionnée
    watch, // Permet de suivre la valeur du service sélectionné
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormInputs>({
    resolver: zodResolver(signUpSchema),
  });
  const selectedService = watch("service_id");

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
            <Input
              {...register("registration_number")}
              placeholder="Registration Number"
              error={errors.registration_number?.message}
            />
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
            <Input
              {...register("position")}
              placeholder="Position"
              error={errors.position?.message}
            />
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

            <Input
              {...register("email")}
              placeholder="Email"
              error={errors.email?.message}
            />
            <Input
              {...register("password")}
              type="password"
              placeholder="Password"
              error={errors.password?.message}
            />
            <Input
              {...register("confirmPassword")}
              type="password"
              placeholder="Confirm Password"
              error={errors.confirm_password?.message}
            />

            <Button
              type="submit"
              label="Sign Up"
              loading={loading}
              disabled={loading}
              className="w-full"
            />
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
