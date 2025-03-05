"use client";
import { useRouter } from "next/navigation";
import { useRoleForm } from "@/app/(authenticated)/roles/view-model";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import PermissionSelector from "./PermissionsSelector";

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

  const router = useRouter();

  
  
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-[30px]">
    <div className="w-full h-[calc(100vh-30px)] bg-white p-10 rounded-xl shadow-xl flex flex-col">
  
  
        <h1 className="text-3xl font-semibold text-gray-800 mb-6 text-center">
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
          ${errors.name ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-gray-300"} 
          focus:border-gray-500`} // Gris lors du focus et rouge en cas d'erreur
      />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
            </div>

            {/* Sélection des permissions */}
            <PermissionSelector 
              allPermissions={allPermissions} 
              selectedPermissions={selectedPermissions} 
              setValue={setValue} 
              errors={errors}
            />

            {/* Boutons d'action */}
            <div className="flex justify-end space-x-3 !mt-12">
              <Button type="submit" className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800">
                {isUpdate ? "Save" : "Create"}
              </Button>

              <Button type="button" className="border bg-white border-black text-black px-4 py-2 rounded-lg hover:bg-gray-100"
                onClick={() => router.back()}>
                Cancel
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}