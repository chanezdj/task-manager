import { useUpdateUser } from "@/app/users/view-model";
import EmailInput from "@/components/ui/inputs/EmailInput";
import { Checkbox } from "@/components/ui/checkbox";

export default function UpdateUserForm() {
  const {
    register,
    handleSubmit,
    onSubmit,
    setValue,
    selectedRoles,
    allRoles,
    isLoading,
    errors,
  } = useUpdateUser();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Modifier l'utilisateur</h1>

      {isLoading ? (
        <p>Chargement des données...</p>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Champ Email Modifiable */}
          <div>
            <EmailInput {...register("email")} error={errors.email?.message} />
          </div>

          {/* Liste des Rôles avec Checkbox ShadCN */}
          <div>
            <p className="block font-medium mb-2">Rôles :</p>
            <ul className="space-y-2">
              {allRoles.map((role) => (
                <li key={role.id} className="flex items-center gap-2">
                  <Checkbox
                    checked={selectedRoles.includes(role.id)}
                    onCheckedChange={(checked) =>
                      setValue(
                        "roles",
                        checked
                          ? [...selectedRoles, role.id]
                          : selectedRoles.filter((r) => r !== role.id)
                      )
                    }
                    id={`role-${role.id}`}
                  />
                  <label htmlFor={`role-${role.id}`} className="text-sm">
                    {role.name}
                  </label>
                </li>
              ))}
            </ul>
            {errors.roles && <p className="text-red-600">{errors.roles.message}</p>}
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
