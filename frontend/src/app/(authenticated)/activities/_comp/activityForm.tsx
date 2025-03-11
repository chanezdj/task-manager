"use client";

import { useRouter } from "next/navigation";
import { useActivityForm } from "@/app/(authenticated)/activities/view-model";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ActivityFormPage() {
  const {
    register,
    handleSubmit,
    onSubmit,
    isLoading,
    errors,
    isUpdate,
    allActivitiesTypes,
    allServices,
    selectedActivityType,
    selectedService,
    setValue,
  } = useActivityForm();

  const router = useRouter();
  console.log(errors);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 p-5">
      <Card className="w-full h-[calc(100vh-30px)] p-10 rounded-xl shadow-xl flex flex-col">
        <CardContent className="p-10 h-full flex flex-col">
          <h1 className="text-4xl font-semibold text-gray-800 dark:text-gray-100 mb-8 text-center">
            {isUpdate ? "Update Activity" : "Create a New Activity"}
          </h1>

          {isLoading ? (
            <p className="text-center text-gray-500">Loading...</p>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Type Activity */}
              <div className="flex flex-col">
                <label
                  htmlFor="type_activity_id"
                  className="text-sm font-medium"
                >
                  Type Activity
                </label>
                <Select
                  value={
                    selectedActivityType ? String(selectedActivityType) : ""
                  }
                  onValueChange={(value) =>
                    setValue("type_activity_id", Number(value), {
                      shouldValidate: true,
                    })
                  }
                >
                  <SelectTrigger className="mt-2 px-4 py-2 border rounded-lg focus:outline-none">
                    <SelectValue placeholder="Select Type Activity" />
                  </SelectTrigger>
                  <SelectContent>
                    {allActivitiesTypes.map((type) => (
                      <SelectItem key={type.id} value={String(type.id)}>
                        {type.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.type_activity_id && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.type_activity_id.message}
                  </p>
                )}
              </div>

              {/* Service */}
              <div className="flex flex-col">
                <label htmlFor="service_id" className="text-sm font-medium">
                  Service
                </label>
                <Select
                  value={selectedService ? String(selectedService) : ""}
                  onValueChange={(value) =>
                    setValue("service_id", Number(value), {
                      shouldValidate: true,
                    })
                  }
                >
                  <SelectTrigger className="mt-2 px-4 py-2 border rounded-lg focus:outline-none">
                    <SelectValue placeholder="Select Service" />
                  </SelectTrigger>
                  <SelectContent>
                    {allServices.map((service) => (
                      <SelectItem key={service.id} value={String(service.id)}>
                        {service.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.service_id && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.service_id.message}
                  </p>
                )}
              </div>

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

              {/* Start Date */}
              <div className="flex flex-col">
                <label htmlFor="startDate" className="text-sm font-medium">
                  Start Date
                </label>
                <Input {...register("start_date")} id="startDate" type="date" />
                {errors.start_date && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.start_date.message}
                  </p>
                )}
              </div>

              {/* Due Date */}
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

              {/* End Date */}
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

              {/* Boutons */}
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
