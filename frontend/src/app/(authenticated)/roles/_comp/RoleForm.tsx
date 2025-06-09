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
      const allIds = Object.values(allPermissions)
        .flat()
        .map((p) => p.id);

      setValue("permissions", allIds);
    } else {
      setValue("permissions", []);
    }
  }, [selectAll, allPermissions, setValue]);
  const allPermissionsArray = Object.values(allPermissions).flat();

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

  const groupedPermissions = allPermissionsArray.reduce((acc, permission) => {
    const group = permission.display_name || "Other";
    if (!acc[group]) {
      acc[group] = [];
    }
    acc[group].push(permission);
    return acc;
  }, {} as Record<string, typeof allPermissionsArray>);

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="w-full rounded-xl shadow-lg">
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
        <CardContent className="p-6">
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <LoaderIcon className="w-8 h-8 animate-spin text-gray-400" />
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Nom du rôle */}
              <div className="flex flex-col max-w-md">
                <label
                  htmlFor="role-name"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Role Name
                </label>
                <Input
                  {...register("name")}
                  id="role-name"
                  type="text"
                  placeholder="Enter role name"
                  className={`px-4 py-2 border rounded-lg transition-all focus:outline-none 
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

              {/* Permissions section */}
              <div className="space-y-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Checkbox
                    id="select-all"
                    checked={selectAll}
                    onCheckedChange={(checked) =>
                      setSelectAll(Boolean(checked))
                    }
                  />
                  <label
                    htmlFor="select-all"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Select all permissions
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {Object.entries(groupedPermissions).map(
                    ([groupName, permissions]) => (
                      <Card key={groupName} className="shadow-sm">
                        <CardHeader className="p-4 border-b">
                          <CardTitle className="text-lg font-semibold capitalize">
                            {groupName.replace(/_/g, " ")}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 space-y-3">
                          {permissions.map((permission) => (
                            <div
                              key={permission.id}
                              className="flex items-center space-x-3 group relative"
                            >
                              <Checkbox
                                id={`permission-${permission.id}`}
                                checked={selectedPermissions.includes(
                                  permission.id
                                )}
                                onCheckedChange={(checked) =>
                                  togglePermission(
                                    permission.id,
                                    Boolean(checked)
                                  )
                                }
                              />
                              <label
                                htmlFor={`permission-${permission.id}`}
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer hover:underline"
                              >
                                {permission.name.replace(/-/g, " ")}
                                {permission.description && (
                                  <span className="absolute hidden group-hover:block z-50 w-48 p-2 mt-2 -ml-2 text-xs text-white bg-gray-800 rounded shadow-lg">
                                    {permission.description}
                                  </span>
                                )}
                              </label>
                            </div>
                          ))}
                        </CardContent>
                      </Card>
                    )
                  )}
                </div>

                {errors.permissions?.message && (
                  <p className="text-sm text-red-500 mt-2">
                    {errors.permissions.message}
                  </p>
                )}
              </div>

              {/* Action buttons */}
              <div className="flex justify-end space-x-3 pt-6">
                <Button
                  type="button"
                  variant="outline"
                  className="border-gray-300 text-gray-700 hover:bg-gray-50"
                  onClick={() => router.back()}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-gray-900 text-white hover:bg-gray-800"
                >
                  Save Changes
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
