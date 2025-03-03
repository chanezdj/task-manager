"use client";

import { useRouter } from "next/navigation";
import { useServiceForm } from "@/app/(authenticated)/services/view-model";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/Button";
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

  const router = useRouter(); // Utilisé pour le bouton Cancel

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-lg bg-white p-10 rounded-xl shadow-2xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          {isUpdate ? "Update Service" : "Create a New Service"}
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
                htmlFor="service-name"
                className="text-sm font-semibold text-gray-700"
              >
                Service Name
              </label>
              <input
                {...register("name")}
                id="service-name"
                type="text"
                placeholder="Service name"
                className="mt-2 px-6 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <p className="block font-semibold mb-2">Users:</p>
              <ul className="space-y-4">
                {allUsers.map((user) => (
                  <li key={user.id} className="flex items-center gap-4">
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
                    <label
                      htmlFor={`user-${user.id}`}
                      className="text-lg text-gray-800"
                    >
                      {user.email}
                    </label>
                  </li>
                ))}
              </ul>
              {errors.users && (
                <p className="text-red-600">{errors.users.message}</p>
              )}
            </div>

            {/* Boutons alignés à droite */}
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
