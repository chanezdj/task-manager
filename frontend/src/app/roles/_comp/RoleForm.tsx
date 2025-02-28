"use client";

import { useRoleForm } from "@/app/roles/view-model";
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
    isUpdate, // Determines if it's an update or a create
  } = useRoleForm();

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-lg bg-white p-10 rounded-lg shadow-xl">
        <h1 className="text-4xl font-semibold text-gray-800 mb-8 text-center">
          {isUpdate ? "Update Role" : "Create a New Role"}
        </h1>

        {isLoading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : (
          <form
            onSubmit={handleSubmit((data) => {
              console.log("handleSubmit called with:", data);
              onSubmit(data);
            })}
            className="space-y-6"
          >
            {/* Role name */}
            <div className="flex flex-col">
              <label
                htmlFor="role-name"
                className="text-sm font-medium text-gray-700"
              >
                Role Name
              </label>
              <input
                {...register("name")}
                id="role-name"
                type="text"
                placeholder="Role name"
                className="mt-2 px-5 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
              )}
            </div>

            {/* Permissions list */}
            <div>
              <p className="block font-medium mb-2">Permissions:</p>
              <ul className="space-y-3">
                {allPermissions.map((permission) => (
                  <li key={permission.id} className="flex items-center gap-3">
                    <Checkbox
                      checked={selectedPermissions.includes(permission.id)}
                      onCheckedChange={(checked) => {
                        setValue(
                          "permissions",
                          checked
                            ? [...selectedPermissions, permission.id]
                            : selectedPermissions.filter(
                                (p) => p !== permission.id
                              )
                        );
                      }}
                      id={`permission-${permission.id}`}
                    />
                    <label
                      htmlFor={`permission-${permission.id}`}
                      className="text-lg text-gray-800"
                    >
                      {permission.name}
                    </label>
                  </li>
                ))}
              </ul>
              {errors.permissions && (
                <p className="text-red-600">{errors.permissions.message}</p>
              )}
            </div>

            {/* Action button */}
            <div className="flex justify-center">
            <button type="submit" className="px-5 py-2 text-sm bg-black text-white rounded-md hover:bg-gray-800 transition-all">
              {isUpdate ? "Update" : "Create"}
            </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
