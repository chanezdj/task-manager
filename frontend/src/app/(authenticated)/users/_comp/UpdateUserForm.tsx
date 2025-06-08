// UpdateUserForm.tsx
"use client";

import { useUpdateUser } from "@/app/(authenticated)/users/view-model";
import { Button } from "@/components/ui/Button";
import UserFormFields from "./UserFormFields";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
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
    isSubmitting,
  } = useUpdateUser();

  const router = useRouter();

  return (
    <div className="max-w-7xl mx-auto">
      {/* Ton Card ici */}

      <Card className="w-full rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 my-8">
        <CardHeader className="bg-gray-50 dark:bg-gray-800 px-8 py-6 border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            Update User
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Update user information and permissions
          </p>
        </CardHeader>

        <CardContent className="p-8">
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <UserFormFields
                register={register}
                errors={errors}
                setValue={setValue}
                selectedService={selectedService}
                allServices={allServices}
              />

              {/* Roles Selector */}
              <div className="space-y-2">
                <label htmlFor="roles">Roles</label>
                <SelectComponent
                  options={allRoles.map((role) => ({
                    value: role.id as number,
                    label: role.name,
                  }))}
                  value={selectedRoles ?? null}
                  onChange={(value) =>
                    setValue("roles", Array.isArray(value) ? value : [])
                  }
                  placeholder="Select roles"
                  isMulti
                  menuPortalTarget={
                    typeof document !== "undefined" ? document.body : null
                  }
                  menuPosition="fixed"
                  className="w-full text-base"
                  error={errors.roles?.message}
                />
              </div>

              {/* Buttons */}
              <div className="flex justify-end space-x-4 pt-8 border-t border-gray-200 dark:border-gray-700">
                <Button
                  type="button"
                  variant="outline"
                  className="border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700 px-6 py-3"
                  onClick={() => router.back()}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-primary hover:bg-primary/90 text-white px-6 py-3"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Saving...
                    </span>
                  ) : (
                    "Save Changes"
                  )}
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
