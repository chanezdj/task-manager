"use client";
import { useRouter } from "next/navigation";
import { useServiceForm } from "@/app/(authenticated)/services/view-model";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import SelectComponent from "@/components/Selectcomponents";
import { Loader2, LoaderIcon } from "lucide-react";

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
    isSubmitting,
  } = useServiceForm();

  const router = useRouter();

  return (
    <div className="flex justify-center items-start min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-4 md:p-8 overflow-y-auto">
      <Card className="w-full max-w-3xl rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 my-8">
        <CardHeader className="bg-gray-50 dark:bg-gray-800 px-8 py-6 border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            {isUpdate ? "Update Service" : "Create New Service"}
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {isUpdate
              ? "Update the service details"
              : "Fill in the form to create a new service"}
          </p>
        </CardHeader>

        <CardContent className="p-8">
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <LoaderIcon className="w-8 h-8 animate-spin text-gray-400" />
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Service Name */}
              <div className="space-y-2">
                <Label htmlFor="name">Service Name*</Label>
                <Input
                  {...register("name")}
                  id="name"
                  type="text"
                  placeholder="Enter service name"
                  className={`focus-visible:ring-2 h-11 ${
                    errors.name
                      ? "focus-visible:ring-destructive border-destructive"
                      : "focus-visible:ring-primary"
                  }`}
                />
                {errors.name && (
                  <p className="text-sm font-medium text-destructive mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Users List */}
              <div className="space-y-2">
                <Label htmlFor="users">Assigned Users</Label>
                <SelectComponent
                  menuPortalTarget={
                    typeof document !== "undefined" ? document.body : null
                  }
                  menuPosition="fixed"
                  menuPlacement="auto"
                  options={allUsers.map((user) => ({
                    value: user.id,
                    label: `${user.firstname} ${user.lastname}`,
                  }))}
                  value={selectedUsers}
                  onChange={(value) =>
                    setValue("users", Array.isArray(value) ? value : [])
                  }
                  placeholder="Select users"
                  isMulti
                  className="w-full text-base"
                  error={errors.users?.message}
                />
              </div>

              {/* Buttons */}
              <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-700">
                <Button
                  type="button"
                  variant="outline"
                  className="border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700 px-6 py-3"
                  onClick={() => router.back()}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-primary hover:bg-primary/90 text-white px-6 py-3"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processing...
                    </span>
                  ) : isUpdate ? (
                    "Save Changes"
                  ) : (
                    "Create Service"
                  )}
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
