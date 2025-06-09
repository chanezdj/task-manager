"use client";

import { useRegister } from "@/app/(unauthenticated)/register/view-model";
import AuthForm from "../../_comp/authform";
import { Input } from "@/components/ui/input";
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
import SelectComponent from "@/components/Selectcomponents";
import { Service } from "@/app/(authenticated)/services/model";

export default function RegisterForm() {
  const { handleRegister, error, loading } = useRegister();
  const [services, setServices] = useState<Service[]>([]);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    async function fetchServices() {
      const serviceList = await listServiceAction();
      const serviceData = serviceList.data.data;
      //console.log("services ", serviceList.data.data);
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
    mode: "onBlur",
  });

  const onSubmit = (data: SignUpFormInputs) => {
    //console.log("Form Data:", data);
    handleRegister(data);
  };

  return (
    <AuthForm formType="register">
      {error && <p className="text-red-500 text-sm p-2 rounded"> ⚠️ {error}</p>}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 flex flex-col mt-4"
      >
        {/* Prénom & Nom */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <Input
              {...register("firstname")}
              placeholder="First Name"
              className={`border border-gray-200 ${
                errors.firstname ? "border-red-500" : ""
              }`}
            />
            <p className="text-red-500 text-sm min-h-[20px]">
              {errors.firstname?.message}
            </p>
          </div>

          <div className="space-y-1">
            <Input
              {...register("lastname")}
              placeholder="Last Name"
              className={`border border-gray-200 ${
                errors.lastname ? "border-red-500" : ""
              }`}
            />
            <p className="text-red-500 text-sm min-h-[20px]">
              {errors.lastname?.message}
            </p>
          </div>
        </div>

        {/* Numéro d'enregistrement & Poste */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <Input
              {...register("registration_number")}
              placeholder="Registration Number"
              className={`border border-gray-200 ${
                errors.registration_number ? "border-red-500" : ""
              }`}
            />
            <p className="text-red-500 text-sm min-h-[20px]">
              {errors.registration_number?.message}
            </p>
          </div>

          <div className="space-y-1">
            <Input
              {...register("position")}
              placeholder="Position"
              className={`border border-gray-200 ${
                errors.position ? "border-red-500" : ""
              }`}
            />
            <p className="text-red-500 text-sm min-h-[20px]">
              {errors.position?.message}
            </p>
          </div>
        </div>

        {/* Service */}
        <div className="space-y-1">
          <SelectComponent
            options={services.map((service) => ({
              value: service.id,
              label: service.name,
            }))}
            value={watch("service_id") ? Number(watch("service_id")) : null}
            onChange={
              (value) =>
                setValue("service_id", value !== null ? String(value) : "") // doit rester number ou null
            }
            //hideLabel={true}
          />
          <p className="text-red-500 text-sm min-h-[20px]">
            {errors.service_id?.message}
          </p>
        </div>

        {/* Email */}
        <div className="relative">
          <Input
            {...register("email")}
            placeholder="Email"
            className={`border border-gray-200 pr-12 ${
              errors.email ? "border-red-500" : ""
            }`}
          />
          <Mail className="absolute right-4 top-1/2 transform -translate-y-[90%] text-red-500 w-6 h-6" />
          <p className="text-red-500 text-sm mt-1 min-h-[20px]">
            {errors.email?.message}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="relative">
            <Input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className={`border border-gray-200 h-10 pr-12 ${
                errors.password ? "border-red-500" : ""
              }`}
            />
            {showPassword ? (
              <EyeOff
                onClick={() => setShowPassword(false)}
                className="absolute right-4 top-[30%] transform -translate-y-1/2 text-red-500 w-6 h-6 cursor-pointer"
              />
            ) : (
              <Eye
                onClick={() => setShowPassword(true)}
                className="absolute right-4 top-[30%] transform -translate-y-1/2 text-red-500 w-6 h-6 cursor-pointer"
              />
            )}
            <p className="text-red-500 text-sm mt-1 min-h-[20px]">
              {errors.password?.message}
            </p>
          </div>

          <div className="relative">
            <Input
              {...register("confirmPassword")}
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm Password"
              className={`border border-gray-200 h-10 pr-12 ${
                errors.confirmPassword ? "border-red-500" : ""
              }`}
            />
            {showConfirmPassword ? (
              <EyeOff
                onClick={() => setShowConfirmPassword(false)}
                className="absolute right-4 top-[30%] transform -translate-y-1/2 text-red-500 w-6 h-6 cursor-pointer"
              />
            ) : (
              <Eye
                onClick={() => setShowConfirmPassword(true)}
                className="absolute right-4 top-[30%] transform -translate-y-1/2 text-red-500 w-6 h-6 cursor-pointer"
              />
            )}
            <p className="text-red-500 text-sm mt-1 min-h-[20px]">
              {errors.confirmPassword?.message}
            </p>
          </div>
        </div>

        {/* Bouton d'inscription */}
        <Button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-md text-white bg-red-500 hover:bg-red-600 transition disabled:opacity-50"
        >
          {loading && <Loader2 className="w-5 h-5 animate-spin" />}
          Sign Up
        </Button>
      </form>
    </AuthForm>
  );
}
