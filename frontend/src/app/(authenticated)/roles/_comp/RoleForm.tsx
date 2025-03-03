"use client";
import { useRouter } from "next/navigation";
import { useRoleForm } from "@/app/(authenticated)/roles/view-model";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/Button";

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
  const router = useRouter(); // Utilisé pour le bouton Cancel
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
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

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

            <div className="flex justify-end space-x-3 mt-6">
              {/* Bouton Save/Create en noir avec texte blanc */}
              <Button
                type="submit"
                className="bg-black text-white hover:bg-gray-800"
              >
                {isUpdate ? "Save" : "Create"}
              </Button>

              {/* Bouton Cancel en blanc avec contour noir et texte noir */}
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
}
