"use client";
import { useRouter } from "next/navigation";
import { useRoleForm } from "@/app/(authenticated)/roles/view-model";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { LoaderIcon } from "lucide-react";

export default function RoleFormPage() {
  const {
    register,
    handleSubmit,
    onSubmit,
    setValue,
    selectedPermissions = [],
    allPermissions,
    isLoading,
    errors,
    isUpdate,
  } = useRoleForm();

  const router = useRouter();
  const [selectAll, setSelectAll] = useState(false);

  // Synchroniser "tout sélectionner"
  useEffect(() => {
    if (selectAll) {
      const allIds = allPermissions.map((p) => p.id);
      setValue("permissions", allIds);
    } else {
      setValue("permissions", []);
    }
  }, [selectAll, allPermissions, setValue]);

  const togglePermission = (id: number, checked: boolean) => {
    const updated = checked
      ? [...selectedPermissions, id]
      : selectedPermissions.filter((pid) => pid !== id);

    setValue("permissions", updated);

    if (updated.length === allPermissions.length) {
      setSelectAll(true);
    } else {
      setSelectAll(false);
    }
  };

  return (
    //<div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 p-5">
    <Card className="w-full p-10 rounded-xl shadow-xl flex flex-col">
      <CardHeader className="border-b bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
        <CardTitle className="text-2xl font-semibold text-gray-800 dark:text-white">
          {isUpdate ? "Update Role" : "Create New Role"}
        </CardTitle>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {isUpdate
            ? "Modify the role details and permissions"
            : "Define a new role and assign permissions"}
        </p>
      </CardHeader>
      <CardContent className="p-10 h-full flex flex-col">
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <LoaderIcon className="w-8 h-8 animate-spin text-gray-400" />
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Nom du rôle */}
            <div className="flex flex-col">
              <label
                htmlFor="role-name"
                className="text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Role Names
              </label>
              <Input
                {...register("name")}
                id="role-name"
                type="text"
                placeholder="Nom du rôle"
                className={`mt-2 px-4 py-2 border rounded-lg transition-all focus:outline-none 
                    ${
                      errors.name
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-gray-300"
                    } 
                    focus:border-gray-500`}
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Permissions avec checkbox */}
            <div className="space-y-4">
              {/* Checkbox "Tout sélectionner" */}
              <div className="flex items-center space-x-2 justify-end">
                <Checkbox
                  id="select-all"
                  checked={selectAll}
                  onCheckedChange={() => setSelectAll(!selectAll)}
                  className="h-5 w-5 rounded-md border-gray-300 dark:border-gray-600"
                />
                <label
                  htmlFor="select-all"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer"
                >
                  Select All
                </label>
              </div>

              {/* Liste des permissions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
                {allPermissions.map((permission) => (
                  <div
                    key={permission.id}
                    className="relative flex items-center space-x-2  bg-gray-100 p-2 rounded-md shadow-md w-40"
                  >
                    {/* Case à cocher positionnée à l'extérieur du rectangle gris */}
                    <div className="absolute -left-6 top-1/2 transform -translate-y-1/2">
                      <Checkbox
                        id={`permission-${permission.id}`}
                        checked={selectedPermissions.includes(permission.id)}
                        onCheckedChange={(checked) =>
                          togglePermission(permission.id, Boolean(checked))
                        }
                      />
                    </div>

                    <label
                      htmlFor={`permission-${permission.id}`}
                      className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer font-bold "
                    >
                      {permission.name}
                    </label>
                  </div>
                ))}
                {errors.permissions?.message && (
                  <p className="text-sm text-red-500 mt-2">
                    {errors.permissions.message}
                  </p>
                )}
              </div>
            </div>

            {/* Boutons */}
            <div className="flex justify-end space-x-3 !mt-10">
              <Button
                type="submit"
                className="bg-black text-white hover:bg-gray-800"
              >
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
    // </div>
  );
}
