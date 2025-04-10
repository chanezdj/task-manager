"use client";
import { useRouter } from "next/navigation";
import { useUpdateTask } from "@/app/(authenticated)/tasks/view-model";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/card";
import SelectComponent from "@/components/Selectcomponents";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { Loader2 } from "lucide-react";

interface TaskFormProps {
  activityId?: number;
  disableActivitySelection?: boolean;
  userId?: number;
  disableUserSelection?: boolean;
}

export default function TaskFormPage({
  activityId,
  disableActivitySelection = false,
  userId,
  disableUserSelection = false,
}: TaskFormProps) {
  const {
    register,
    handleSubmit,
    onSubmit,
    isLoading,
    errors,
    isUpdate,
    allActivities,
    allChannels,
    allPriorities,
    allStatus,
    allUsers,
    selectedActivity,
    selectedUser,
    selectedChannels,
    selectedStatus,
    selectedPriority,
    setValue,
    isSubmitting,
  } = useUpdateTask();

  const router = useRouter();

  useEffect(() => {
    if (activityId) {
      setValue("activity_id", activityId);
    }
    if (userId) {
      setValue("user_id", userId);
    }
  }, [activityId, userId, setValue]);
  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      console.log("Form validation errors:", errors);
    }
  }, [errors]); // Affi

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 p-5">
      <Card className="w-full h-[calc(150vh)] p-10 rounded-xl shadow-xl flex flex-col">
        <CardContent className="p-10 h-full flex flex-col">
          <h1 className="text-4xl font-semibold text-gray-800 dark:text-gray-100 mb-8 text-center">
            {isUpdate ? "Update Task" : "Create a New Task"}
          </h1>

          {isLoading ? (
            <div className="flex justify-center items-center h-full">
              <Loader2 className="w-10 h-10 animate-spin text-gray-600 dark:text-gray-300" />
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6 flex flex-col flex-grow"
            >
              {!disableActivitySelection && (
                <SelectComponent
                  options={allActivities.map((a) => ({
                    value: a.id,
                    label: a.title,
                  }))}
                  value={selectedActivity}
                  onChange={(value) => setValue("activity_id", value)}
                  label="Activity"
                  error={errors.activity_id?.message}
                />
              )}

              {!disableUserSelection && (
                <SelectComponent
                  options={allUsers.map((u) => ({
                    value: u.id,
                    label: u.email,
                  }))}
                  value={selectedUser}
                  onChange={(value) => setValue("user_id", value)}
                  label="User"
                  error={errors.user_id?.message}
                />
              )}

              <div className="flex flex-col">
                <label htmlFor="title" className="text-sm font-medium">
                  Title
                </label>
                <Input
                  {...register("title")}
                  id="title"
                  type="text"
                  placeholder="Enter task title"
                />
                {errors.title && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.title.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col">
                <label htmlFor="description" className="text-sm font-medium">
                  Description
                </label>
                <Input
                  {...register("description")}
                  id="description"
                  placeholder="Enter task description"
                />
                {errors.description && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.description.message}
                  </p>
                )}
              </div>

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
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                {/* <div className="flex flex-col">
                  <label htmlFor="end_date" className="text-sm font-medium">
                    Deadline
                  </label>
                  <Input {...register("deadline")} id="end_date" type="date" />
                  {errors.end_date && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.end_date.message}
                    </p>
                  )}
                </div> */}
              </div>

              <SelectComponent
                options={allStatus.map((s) => ({ value: s.id, label: s.name }))}
                value={selectedStatus}
                onChange={(value) => setValue("status_id", value)}
                label="Status"
                error={errors.status_id?.message}
              />

              <SelectComponent
                options={allPriorities.map((P) => ({
                  value: P.id,
                  label: P.name,
                }))}
                value={selectedPriority}
                onChange={(value) => setValue("priority_id", value)}
                label="Priority"
                error={errors.priority_id?.message}
              />

              <SelectComponent
                options={allChannels.map((c) => ({
                  value: c.id,
                  label: c.name,
                }))}
                value={selectedChannels ?? []}
                onChange={(values) => setValue("channels", values)}
                label="Channels"
                isMulti
                error={errors.channels?.message}
              />

              <div className="flex flex-wrap gap-4">
                {/* Progress */}
                <div className="flex-1 min-w-[120px]">
                  <label
                    htmlFor="progress"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Progress (%)
                  </label>
                  <Input
                    type="number"
                    id="progress"
                    {...register("progress", { valueAsNumber: true })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    min={0}
                    max={100}
                  />
                  {errors.progress && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.progress.message}
                    </p>
                  )}
                </div>

                {/* Mandays */}
                <div className="flex-1 min-w-[120px]">
                  <label
                    htmlFor="mandays"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Mandays
                  </label>
                  <Input
                    type="number"
                    id="mandays"
                    {...register("mandays", { valueAsNumber: true })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    min={0}
                  />
                  {errors.mandays && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.mandays.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex justify-end space-x-3 !mt-10">
                <Button
                  type="submit"
                  className="bg-black text-white hover:bg-gray-800"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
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
                  disabled={isSubmitting}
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
