import { useUpdateRole } from "@/app/roles/view-model";
import { Checkbox } from "@/components/ui/checkbox";

export default function UpdateRolesForm() {
  const {
    register,
    handleSubmit,
    onSubmit,
    setValue,
    selectedPermissions = [],
    Allpermissions,
    isLoading,
    errors,
  } = useUpdateRole();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Update Role</h1>

      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <form  onSubmit={handleSubmit((data) => { console.log("handleSubmit appelé avec :", data);
          onSubmit(data); })}className="space-y-4">
          {/* Champ name */}
<div className="flex flex-col">
  <label htmlFor="role-name" className="text-sm font-medium text-gray-700">
    Role Name
  </label>
  <input
    {...register("name")}
    id="role-name"
    type="text"
    placeholder="Enter role name"
    className="mt-1 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
  />
  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
</div>

          {/* Liste des Permissions */}
          <div>
            <p className="block font-medium mb-2">Permissions :</p>
            <ul className="space-y-2">
              {Allpermissions.map((permission) => (
                <li key={permission.id} className="flex items-center gap-2">
                  <Checkbox
                    checked={selectedPermissions.includes(permission.id)}
                    onCheckedChange={(checked) => {
                      setValue(
                        "permissions",
                        checked
                          ? [...selectedPermissions, permission.id]
                          : selectedPermissions.filter((r) => r !== permission.id)
                      );
                    }}
                    id={`permission-${permission.id}`}
                  />
                  <label htmlFor={`permission-${permission.id}`} className="text-sm">
                    {permission.name}
                  </label>
                </li>
              ))}
            </ul>
            {errors.permissions && <p className="text-red-600">{errors.permissions.message}</p>}
          </div>
              
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
          >
            Mettre à jour l'utilisateur
          </button>
         
        </form>
      )}
    </div>
  );
}
