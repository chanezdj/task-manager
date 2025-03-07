"use client";

import { useRouter } from "next/navigation";
import { useServiceForm } from "@/app/(authenticated)/services/view-model";
import UserSelect from "./UserList";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/card";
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
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 p-5">
      <Card className="w-full h-[calc(100vh-30px)]  p-10 rounded-xl shadow-xl flex flex-col">
        <CardContent className="p-10 h-full flex flex-col">
        <h1 className="text-4xl font-semibold text-gray-800 dark:text-gray-100 mb-8 text-center">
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
                className="text-sm font-medium "
              >
                Service Name
              </label>
              <Input
        {...register("name")}
        id="service-name"
        type="text"
        placeholder="Service name"
        className={`mt-2 px-4 py-2 border rounded-lg transition-all focus:outline-none 
          ${errors.name ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-gray-300"} 
          focus:border-gray-500`} // Gris lors du focus et rouge en cas d'erreur
      />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
            
              <UserSelect
                users={allUsers}
                selectedUsers={selectedUsers}
                onChange={(users) => setValue("users", users)}
              />
              {errors.users && (
                <p className="text-red-600 text-sm">{errors.users.message}</p>
              )}
            </div>

            {/* Boutons alignés à droite */}
            <div className="flex justify-end space-x-3 !mt-10">
                <Button type="submit" className="bg-black text-white hover:bg-gray-800">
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