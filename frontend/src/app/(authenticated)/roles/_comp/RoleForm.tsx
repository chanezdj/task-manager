"use client";
import { useRouter } from "next/navigation";
import { useRoleForm } from "@/app/(authenticated)/roles/view-model";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";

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
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 p-5">
      <Card className="w-full h-[calc(100vh-30px)] p-10 rounded-xl shadow-xl flex flex-col">
        <CardContent className="p-10 h-full flex flex-col">
          <h1 className="text-4xl font-semibold text-gray-800 dark:text-gray-100 mb-8 text-center">
            {isUpdate ? "Update Role" : "Create a New Role"}
          </h1>

          {isLoading ? (
            <p className="text-center text-gray-500">Loading...</p>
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
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="select-all"
                    checked={selectAll}
                    onCheckedChange={() => setSelectAll(!selectAll)}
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
  {allPermissions
    .sort((a, b) => a.name.localeCompare(b.name)) // Trie les permissions par nom
    .map((permission) => (
      <div
        key={permission.id}
        className="flex items-center space-x-2 p-4 border border-gray-300 rounded-lg shadow-sm hover:shadow-md bg-white dark:bg-gray-800 dark:border-gray-600"
      >
        <Checkbox
          id={`permission-${permission.id}`}
          checked={selectedPermissions.includes(permission.id)}
          onCheckedChange={(checked) =>
            togglePermission(permission.id, Boolean(checked))
          }
        />
        <label
          htmlFor={`permission-${permission.id}`}
          className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer"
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

{/* Affichage des erreurs */}
{errors.permissions?.message && (
  <p className="text-sm text-red-500 mt-2">
    {errors.permissions.message}
  </p>
)}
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
    </div>
  );
}
