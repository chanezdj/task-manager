"use client";
import { useRouter } from "next/navigation";
import { useUpdateTask } from "@/app/(authenticated)/tasks/view-model";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import SelectComponent from "@/components/Selectcomponents";
import { useEffect } from "react";
import { Loader2, LoaderIcon } from "lucide-react";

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
  }, [errors]);

  return (
    // <div className="flex justify-center items-start min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-4 md:p-8 overflow-y-auto">
    <Card className="w-full  rounded-xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700 my-8">
      <CardHeader className="bg-gray-50 dark:bg-gray-800 px-8 py-6 border-b border-gray-200 dark:border-gray-700">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          {isUpdate ? "Update Task" : "Create New Task"}
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          {isUpdate
            ? "Update the task details"
            : "Fill in the form to create a new task"}
        </p>
      </CardHeader>

      <CardContent className="p-8 space-y-8">
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <LoaderIcon className="w-8 h-8 animate-spin text-gray-400" />
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Colonne de gauche */}
              <div className="space-y-6">
                {!disableActivitySelection && (
                  <div className="space-y-2">
                    <Label htmlFor="activity_id">Activity*</Label>
                    <SelectComponent
                      options={allActivities.map((a) => ({
                        value: a.id,
                        label: a.title,
                      }))}
                      value={selectedActivity}
                      onChange={(value) =>
                        setValue("activity_id", value as number)
                      }
                      placeholder="Select activity"
                      menuPortalTarget={
                        typeof document !== "undefined" ? document.body : null
                      }
                      menuPosition="fixed"
                      menuPlacement="bottom"
                      className="w-full text-base"
                      error={errors.activity_id?.message}
                    />
                  </div>
                )}

                {/* Title */}
                <div className="space-y-2">
                  <Label htmlFor="title">Title*</Label>
                  <Input
                    {...register("title")}
                    id="title"
                    type="text"
                    placeholder="Enter task title"
                    className="focus-visible:ring-2 focus-visible:ring-primary h-11"
                  />
                  {errors.title && (
                    <p className="text-sm font-medium text-destructive mt-1">
                      {errors.title.message}
                    </p>
                  )}
                </div>

                {/* Dates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="start_date">Start Date</Label>
                    <Input
                      {...register("start_date")}
                      id="start_date"
                      type="date"
                      className="focus-visible:ring-2 focus-visible:ring-primary h-11"
                    />
                    {errors.start_date && (
                      <p className="text-sm font-medium text-destructive mt-1">
                        {errors.start_date.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="due_date">Due Date</Label>
                    <Input
                      {...register("due_date")}
                      id="due_date"
                      type="date"
                      className="focus-visible:ring-2 focus-visible:ring-primary h-11"
                    />
                    {errors.due_date && (
                      <p className="text-sm font-medium text-destructive mt-1">
                        {errors.due_date.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Progress & Mandays */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="progress">Progress (%)</Label>
                    <Input
                      type="number"
                      id="progress"
                      {...register("progress", { valueAsNumber: true })}
                      className="focus-visible:ring-2 focus-visible:ring-primary h-11"
                      min={0}
                      max={100}
                    />
                    {errors.progress && (
                      <p className="text-sm font-medium text-destructive mt-1">
                        {errors.progress.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mandays">Mandays</Label>
                    <Input
                      type="number"
                      id="mandays"
                      {...register("mandays", { valueAsNumber: true })}
                      className="focus-visible:ring-2 focus-visible:ring-primary h-11"
                      min={0}
                    />
                    {errors.mandays && (
                      <p className="text-sm font-medium text-destructive mt-1">
                        {errors.mandays.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Colonne de droite */}
              <div className="space-y-6">
                {!disableUserSelection && (
                  <div className="space-y-2">
                    <Label htmlFor="user_id">Assigned User*</Label>
                    <SelectComponent
                      options={allUsers.map((u) => ({
                        value: u.id as number,
                        label: `${u.firstname} ${u.lastname}`,
                      }))}
                      value={selectedUser}
                      onChange={(value) => setValue("user_id", value as number)}
                      placeholder="Select user"
                      menuPortalTarget={
                        typeof document !== "undefined" ? document.body : null
                      }
                      menuPosition="fixed"
                      menuPlacement="bottom"
                      className="w-full text-base"
                      error={errors.user_id?.message}
                    />
                  </div>
                )}

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Input
                    {...register("description")}
                    id="description"
                    placeholder="Enter task description"
                    className="focus-visible:ring-2 focus-visible:ring-primary h-11"
                  />
                  {errors.description && (
                    <p className="text-sm font-medium text-destructive mt-1">
                      {errors.description.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="priority_id">Priority*</Label>
                  <SelectComponent
                    options={allPriorities.map((p) => ({
                      value: p.id,
                      label: p.name,
                    }))}
                    value={selectedPriority as number}
                    onChange={(value) =>
                      setValue("priority_id", value as number)
                    }
                    placeholder="Select priority"
                    menuPortalTarget={
                      typeof document !== "undefined" ? document.body : null
                    }
                    menuPosition="fixed"
                    menuPlacement="bottom"
                    className="w-full text-base"
                    error={errors.priority_id?.message}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* End Date */}
                  <div className="space-y-2">
                    <Label htmlFor="end_date">End Date</Label>
                    <Input
                      {...register("end_date")}
                      id="end_date"
                      type="date"
                      className="focus-visible:ring-2 focus-visible:ring-primary h-11"
                    />
                    {errors.end_date && (
                      <p className="text-sm font-medium text-destructive mt-1">
                        {errors.end_date.message}
                      </p>
                    )}
                  </div>

                  {/* Status */}
                  <div className="space-y-2">
                    <Label htmlFor="status_id">Status*</Label>
                    <SelectComponent
                      options={allStatus.map((s) => ({
                        value: s.id,
                        label: s.name,
                      }))}
                      value={selectedStatus}
                      onChange={(value) =>
                        setValue("status_id", value as number)
                      }
                      placeholder="Select status"
                      menuPortalTarget={
                        typeof document !== "undefined" ? document.body : null
                      }
                      menuPosition="fixed"
                      menuPlacement="bottom"
                      className="w-full text-base"
                      error={errors.status_id?.message}
                    />
                  </div>
                </div>

                {/* Channels */}
                <div className="space-y-2 mt-4">
                  <Label htmlFor="channels">Channels</Label>
                  <SelectComponent
                    options={allChannels.map((c) => ({
                      value: c.id,
                      label: c.name,
                    }))}
                    value={selectedChannels ?? []}
                    onChange={(values) =>
                      setValue("channels", values as number[])
                    }
                    placeholder="Select channels"
                    isMulti
                    menuPortalTarget={
                      typeof document !== "undefined" ? document.body : null
                    }
                    menuPosition="fixed"
                    className="w-full text-base"
                    error={errors.channels?.message}
                  />
                </div>
              </div>
            </div>

            {/* Boutons en bas du formulaire */}
            <div className="flex justify-end space-x-4 pt-8 border-t border-gray-200 dark:border-gray-700">
              <Button
                type="button"
                variant="outline"
                className="border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700 px-6 py-3"
                onClick={() => router.back()}
                disabled={isSubmitting}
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
                  "Create Task"
                )}
              </Button>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
    //</div>
  );
}
