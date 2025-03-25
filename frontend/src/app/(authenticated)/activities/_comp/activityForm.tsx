import { useRouter } from "next/navigation";
import { useActivityForm } from "@/app/(authenticated)/activities/view-model";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/card";

import SelectComponent from "@/components/Selectcomponents";
import { Loader2 } from "lucide-react";

export default function ActivityFormPage() {
  const {
    register,
    handleSubmit,
    onSubmit,
    isLoading,
    errors,
    isUpdate,
    allServices,
    selectedService,
    setValue,
    allActivitiesTypes,
    selectedActivityType,
    isSubmitting,
  } = useActivityForm();
  // const handleServiceChange = (value: number | null) => {
  //   setValue("service_id", value);
  // };

  const router = useRouter();

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 p-5">
      <Card className="w-full h-[calc(100vh-30px)] p-10 rounded-xl shadow-xl flex flex-col">
        <CardContent className="p-10 h-full flex flex-col">
          <h1 className="text-4xl font-semibold text-gray-800 dark:text-gray-100 mb-8 text-center">
            {isUpdate ? "Update Activity" : "Create a New Activity"}
          </h1>

          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6 flex flex-col flex-grow"
            >
              {/* Type Activity Selector */}
              <SelectComponent
                options={allActivitiesTypes.map((type) => ({
                  value: type.id,
                  label: type.name,
                }))}
                value={selectedActivityType}
                onChange={(value) => setValue("type_activity_id", value)}
                label="Type Activity"
                error={errors.type_activity_id?.message}
              />

              <SelectComponent
                options={allServices.map((service) => ({
                  value: service.id,
                  label: service.name,
                }))}
                value={selectedService}
                onChange={(value) => setValue("service_id", value)}
                label="Service"
                error={errors.service_id?.message}
              />

              {/* Title */}
              <div className="flex flex-col">
                <label htmlFor="title" className="text-sm font-medium">
                  Title
                </label>
                <Input
                  {...register("title")}
                  id="title"
                  type="text"
                  placeholder="Enter activity title"
                />
                {errors.title && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.title.message}
                  </p>
                )}
              </div>

              {/* Description */}
              <div className="flex flex-col">
                <label htmlFor="description" className="text-sm font-medium">
                  Description
                </label>
                <Input
                  {...register("description")}
                  id="description"
                  placeholder="Enter activity description"
                />
                {errors.description && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.description.message}
                  </p>
                )}
              </div>

              {/* Dates */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <label htmlFor="startDate" className="text-sm font-medium">
                    Start Date
                  </label>
                  <Input
                    {...register("start_date")}
                    id="startDate"
                    type="date"
                  />
                  {errors.start_date && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.start_date.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col">
                  <label htmlFor="due_date" className="text-sm font-medium">
                    Due Date
                  </label>
                  <Input {...register("due_date")} id="due_date" type="date" />
                  {errors.due_date && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.due_date.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col">
                  <label htmlFor="end_date" className="text-sm font-medium">
                    End Date
                  </label>
                  <Input {...register("end_date")} id="end_date" type="date" />
                  {errors.end_date && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.end_date.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Status */}
              <div className="flex flex-col">
                <label htmlFor="status" className="text-sm font-medium">
                  Status
                </label>
                <Input
                  {...register("status")}
                  id="status"
                  type="text"
                  placeholder="Enter activity status"
                />
                {errors.status && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.status.message}
                  </p>
                )}
              </div>

              {/* Buttons */}
              <div className="flex justify-end space-x-3 mt-10">
                <Button
                  type="submit"
                  className="bg-black text-white hover:bg-gray-800"
                >
                  {isUpdate ? "Save" : "Create"}
                </Button>
                <Button
                  type="submit"
                  className="bg-black text-white hover:bg-gray-800"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" /> Processing...
                    </span>
                  ) : isUpdate ? (
                    "Save"
                  ) : (
                    "Create"
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="border-black text-black"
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
