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
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-lg bg-white p-10 rounded-lg shadow-xl">
        <h1 className="text-4xl font-semibold text-gray-800 mb-8 text-center">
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
            {/* Service name */}
            <div className="flex flex-col">
              <label
                htmlFor="service-name"
                className="text-sm font-medium text-gray-700"
              >
                Service Name
              </label>
              <input
                {...register("name")}
                id="service-name"
                type="text"
                placeholder="Service name"
                className="mt-2 px-6 py-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
              )}
            </div>

            {/* Users list */}
            <div>
              <p className="block font-medium mb-2">Users:</p>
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
