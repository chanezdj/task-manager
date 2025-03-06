// src/components/UpdateUserForm.tsx
import { useRouter } from "next/navigation";
import { useUpdateUser } from "@/app/(authenticated)/users/view-model";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/Button";
import ServiceSelector from "./ServiceSelector";
import RoleSelector from "./RoleSelector";

const UpdateUserForm = () => {
  const {
    register,
    handleSubmit,
    onSubmit,
    setValue,
    selectedRoles,
    allRoles,
    isLoading,
    errors,
    selectedService,
    allServices,
    isSubmitting,
  } = useUpdateUser();

  const router = useRouter();

  const handleServiceChange = (value: number | null) => {
    setValue("service_id", value);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-[30px]">
      <div className="w-full h-[calc(100vh-30px)] bg-white p-10 rounded-xl shadow-xl flex flex-col">
        <h1 className="text-4xl font-semibold text-gray-800 mb-8 text-center">
          Update User
        </h1>

        {isLoading ? (
          <div className="text-center text-gray-500">Loading...</div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            {/* registration_number */}
            <div>
              <label
                htmlFor="registration_number"
                className="block font-medium"
              >
                registration_number
              </label>
              <Input
                id="registration_number"
                {...register("registration_number")}
                className={`mt-2 px-4 py-2 border rounded-lg transition-all focus:outline-none 
                  ${
                    errors.registration_number
                      ? "border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:ring-gray-300"
                  } 
                  focus:border-gray-500`}
              />
              {errors.registration_number && (
                <p className="text-red-600">
                  {errors.registration_number.message}
                </p>
              )}
            </div>
            {/* Firstname and Lastname on the same line */}
            <div className="flex space-x-4">
              <div className="flex-1">
                <label htmlFor="firstname" className="block font-medium">
                  Firstname
                </label>
                <Input
                  id="firstname"
                  {...register("firstname")}
                  className={`mt-2 px-4 py-2 border rounded-lg transition-all focus:outline-none 
                    ${
                      errors.name
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-gray-300"
                    } 
                    focus:border-gray-500`}
                />
                {errors.firstname && (
                  <p className="text-red-600">{errors.firstname.message}</p>
                )}
              </div>

              <div className="flex-1">
                <label htmlFor="lastname" className="block font-medium">
                  Lastname
                </label>
                <Input
                  id="lastname"
                  {...register("lastname")}
                  className={`mt-2 px-4 py-2 border rounded-lg transition-all focus:outline-none 
                    ${
                      errors.name
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-gray-300"
                    } 
                    focus:border-gray-500`}
                />
                {errors.lastname && (
                  <p className="text-red-600">{errors.lastname.message}</p>
                )}
              </div>
            </div>

            {/* Position */}
            <div>
              <label htmlFor="position" className="block font-medium">
                Position
              </label>
              <Input
                id="position"
                {...register("position")}
                className={`mt-2 px-4 py-2 border rounded-lg transition-all focus:outline-none 
                  ${
                    errors.name
                      ? "border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:ring-gray-300"
                  } 
                  focus:border-gray-500`}
              />
              {errors.position && (
                <p className="text-red-600">{errors.position.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block font-medium">
                Email
              </label>
              <Input
                id="email"
                {...register("email")}
                className={`mt-2 px-4 py-2 border rounded-lg transition-all focus:outline-none 
                  ${
                    errors.email
                      ? "border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:ring-gray-300"
                  } 
                  focus:border-gray-500`}
              />
              {errors.email && (
                <p className="text-red-600">{errors.email.message}</p>
              )}
            </div>

            {/* Service */}
            <ServiceSelector
              allServices={allServices}
              selectedService={selectedService}
              onServiceChange={handleServiceChange}
              error={errors.service_id?.message}
            />

            {/* Roles */}
            <div>
              <RoleSelector
                allRoles={allRoles}
                selectedRoles={selectedRoles}
                setValue={setValue}
                errors={errors}
              />
              {errors.roles && (
                <p className="text-red-600">{errors.roles.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-3 !mt-12">
              <Button
                type="submit"
                className="bg-black text-white hover:bg-gray-800"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Saving..." : "save"}
              </Button>

              <Button
                type="submit"
                className="bg-black text-white hover:bg-gray-800"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Saving..." : "save"}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default UpdateUserForm;
