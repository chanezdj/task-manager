"use client";

import { useServiceForm } from "@/app/services/view-model";
import { Checkbox } from "@/components/ui/checkbox";

export default function ServiceFormPage() {
  const {
    register,
    handleSubmit,
    onSubmit,
    setValue,
    selectedUsers = [],
    allUsers,
    isLoading,
    errors,
    isUpdate,
  } = useServiceForm();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        {isUpdate ? "Modifier le Service" : "Créer un Nouveau Service"}
      </h1>

      {isLoading ? (
        <p>Chargement...</p>
      ) : (
        <form
          onSubmit={handleSubmit((data) => {
            console.log("handleSubmit appelé avec :", data);
            onSubmit(data);
          })}
          className="space-y-4"
        >
          {/* Nom du service */}
          <div className="flex flex-col">
            <label
              htmlFor="service-name"
              className="text-sm font-medium text-gray-700"
            >
              Nom du Service
            </label>
            <input
              {...register("name")}
              id="service-name"
              type="text"
              placeholder="Nom du service"
              className="mt-1 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Liste des utilisateurs */}
          <div>
            <p className="block font-medium mb-2">Users:</p>
            <ul className="space-y-2">
              {allUsers.map((user) => (
                <li key={user.id} className="flex items-center gap-2">
                  <Checkbox
                    checked={selectedUsers.includes(user.id)}
                    onCheckedChange={(checked) => {
                      setValue(
                        "users",
                        checked
                          ? [...selectedUsers, user.id]
                          : selectedUsers.filter((u) => u !== user.id)
                      );
                    }}
                    id={`user-${user.id}`}
                  />
                  <label htmlFor={`user-${user.id}`} className="text-sm">
                    {user.email}
                  </label>
                </li>
              ))}
            </ul>
            {errors.users && (
              <p className="text-red-600">{errors.users.message}</p>
            )}
          </div>

          {/* Bouton d'action */}
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
          >
            {isUpdate ? "Mettre à Jour" : "Créer"}
          </button>
        </form>
      )}
    </div>
  );
}
