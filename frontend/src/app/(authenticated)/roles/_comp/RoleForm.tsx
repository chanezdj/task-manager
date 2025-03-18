"use client";
import { useRouter } from "next/navigation";
import { useRoleForm } from "@/app/(authenticated)/roles/view-model";
import { useState } from "react";
import { Input } from "@/components/ui/input";


import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/card";
import SelectComponent from "@/components/Selectcomponents";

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

  const router = useRouter();

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 p-5">
      <Card className="w-full h-[calc(100vh-30px)]  p-10 rounded-xl shadow-xl flex flex-col">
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
                <label htmlFor="role-name" className="text-sm font-medium ">
                  Role Name
                </label>
                <Input
                  {...register("name")}
                  id="role-name"
                  type="text"
                  placeholder="Role name"
                  className={`mt-2 px-4 py-2 border rounded-lg transition-all focus:outline-none 
          ${
            errors.name
              ? "border-red-500 focus:ring-red-500"
              : "border-gray-300 focus:ring-gray-300"
          } 
          focus:border-gray-500`} // Gris lors du focus et rouge en cas d'erreur
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Sélection des permissions */}
              <SelectComponent
  options={allPermissions.map((p) => ({
    value: p.id,
    label: p.name,
  }))}  
  value={selectedPermissions}
  onChange={(value) => setValue("permissions", value)}
  label="Permissions"
  isMulti
  error={errors.permissions?.message}
/>



              {/* Boutons d'action */}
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
