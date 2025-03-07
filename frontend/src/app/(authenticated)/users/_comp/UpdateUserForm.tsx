"use client";

import { useUpdateUser } from "@/app/(authenticated)/users/view-model";
import { Button } from "@/components/ui/Button";
import UserFormFields from "./UserFormFields";
import RoleSelector from "./RoleSelector";
import { useRouter } from "next/navigation";

const UpdateUserForm = () => {
  const {
    register,
    handleSubmit,
    onSubmit,
    setValue,
    isLoading,
    errors,
    selectedService,
    allServices,
    selectedRoles,
    allRoles,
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
            {/* Champs communs */}
            <UserFormFields
              register={register}
              errors={errors}
              setValue={setValue}
              selectedService={selectedService}
              allServices={allServices}
              handleServiceChange={handleServiceChange}
            />

            {/* Sélecteur de rôles */}
            <RoleSelector
              allRoles={allRoles}
              selectedRoles={selectedRoles}
              setValue={setValue}
              error={errors.role_id?.message}
            />

            {/* Boutons */}
            <div className="flex justify-end space-x-3 !mt-12">
              <Button
                type="submit"
                className="bg-black text-white hover:bg-gray-800"
               
              >
                Save
              </Button>

              <Button
                type="button"
                variant="outline"
                className="border-black text-black hover:bg-gray-100"
                onClick={() => router.back()}
              >
                Cancel
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default UpdateUserForm;
