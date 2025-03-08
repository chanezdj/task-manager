"use client";

import { useRegister } from "@/app/(unauthenticated)/register/view-model";
import AuthForm from "../../_comp/authform";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
    mode: "onBlur",
  });

  const onSubmit = (data: SignUpFormInputs) => {
    console.log("Form Data:", data);
    handleRegister(data);
  };

  return (
    <AuthForm formType="register">
      {error && <p className="text-red-500 text-sm  p-2 rounded"> ⚠️{error}</p>}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 flex-col">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Input
              {...register("firstname")}
              placeholder="First Name"
              className={errors.firstname ? "border-red-500" : ""}
            />
            {errors.firstname && (
              <p className="text-red-500 text-sm">{errors.firstname.message}</p>
            )}
          </div>

          <div>
            <Input
              {...register("lastname")}
              placeholder="Last Name"
              className={errors.lastname ? "border-red-500" : ""}
            />
            {errors.lastname && (
              <p className="text-red-500 text-sm">{errors.lastname.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Input
              {...register("registration_number")}
              placeholder="Registration Number"
              className={errors.registration_number ? "border-red-500" : ""}
            />
            {errors.registration_number && (
              <p className="text-red-500 text-sm">
                {errors.registration_number.message}
              </p>
            )}
          </div>

          <div>
            <Input
              {...register("position")}
              placeholder="Position"
              className={errors.position ? "border-red-500" : ""}
            />
            {errors.position && (
              <p className="text-red-500 text-sm">{errors.position.message}</p>
            )}
          </div>
        </div>

        <div>
          <Select
            onValueChange={(value) => setValue("service_id", value)}
            defaultValue={watch("service_id")}
          >
            <SelectTrigger
              className={errors.service_id ? "border-red-500" : ""}
            >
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
            <p className="text-red-500 text-sm">{errors.service_id.message}</p>
          )}
        </div>

        <div className="relative ">
          <Input
            {...register("email")}
            placeholder="Email"
            className={errors.email ? "border-red-500" : ""}
          />
          <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500" />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="relative">
            <Input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className={errors.password ? " h-10 border-red-500" : ""}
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
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            )}
          </div>

          <div className="relative">
            <Input
              {...register("confirmPassword")}
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm Password"
              className={errors.confirmPassword ? " h-10  border-red-500" : ""}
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
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
        </div>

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
