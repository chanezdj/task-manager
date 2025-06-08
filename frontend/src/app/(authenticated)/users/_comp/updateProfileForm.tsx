"use client";

import { useUpdateProfile } from "@/app/(authenticated)/users/view-model";
import UserFormFields from "./UserFormFields";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

const UpdateProfileForm = () => {
  const {
    register,
    handleSubmit,
    onSubmit,
    setValue,
    isLoading,
    errors,
    selectedService,
    allServices,
    isSubmitting,
  } = useUpdateProfile();
  const router = useRouter();

  // const handleServiceChange = (value: number | null) => {
  //   setValue("service_id", value ?? 0);
  // };

  return (
    //<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-4">
    <Card className="w-full  rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
      <CardHeader className="px-8 py-6 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Update Profile
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Modify your personal and professional information below
        </p>
      </CardHeader>

      <CardContent className="p-8">
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <UserFormFields
              register={register}
              errors={errors}
              setValue={setValue}
              selectedService={selectedService}
              allServices={allServices}
              //handleServiceChange={handleServiceChange}
            />

            {/* Boutons */}
            <div className="flex justify-end gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
              <Button
                type="button"
                variant="outline"
                className="border-gray-300 text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700 px-6 py-3"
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
                    Saving...
                  </span>
                ) : (
                  "Save Changes"
                )}
              </Button>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
    //</div>
  );
};

export default UpdateProfileForm;
