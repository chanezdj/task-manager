"use client";

import { useUpdateUser } from "@/app/(authenticated)/users/view-model";
import { Button } from "@/components/ui/Button";
import UserFormFields from "./UserFormFields";
import RoleSelector from "./RoleSelector";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import SelectComponent from "@/components/Selectcomponents";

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
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 p-5">
      <Card className="w-full h-[calc(100vh-30px)]  p-10 rounded-xl shadow-xl flex flex-col">
        <CardContent className="p-10 h-full flex flex-col">
          <h1 className="text-4xl font-semibold text-gray-800 dark:text-gray-100 mb-8 text-center">
            Update User
          </h1>

          {isLoading ? (
            <div className="text-center text-gray-500 dark:text-gray-400">
              Loading...
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-grow space-y-3">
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
              <SelectComponent
  options={allRoles.map((role) => ({
    value: role.id,
    label: role.name,
  }))}  
  value={selectedRoles}
  onChange={(value) => setValue("roles", value)}
  label="Roles"
  isMulti
  error={errors.roles?.message}
/>


              {/* Boutons */}
              <div className="flex justify-end space-x-3 !mt-10">
                <Button type="submit" className="bg-black text-white hover:bg-gray-800">
                  Save
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  className="border-black text-black dark:border-gray-300 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  onClick={() => router.back()}
                >
                  Cancel
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default UpdateUserForm;
