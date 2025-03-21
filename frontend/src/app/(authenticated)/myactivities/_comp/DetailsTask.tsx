"use client";

import { useTaskAction } from "@/app/(authenticated)/tasks/view-model";
import { Button } from "@/components/ui/Button";

import { MoreVertical, Edit, Trash, Eye, Plus } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useTasks } from "../view-model";

export default function DetailsTasks({ activityId }) {
  const {
    handleDeleteTask,
    taskToDelete,
    setTaskToDelete,
    setOpenSuccessDialog,
    openSuccessDialog,
    deletedTask,
    openDeleteDialog,
    setOpenDeleteDialog,
  } = useTaskAction();
  const {
    handleCreateTask,
    handleUpdateTask,
    handleViewTask,
    detailTask,
    loading,
    error,
    canCreate,
    canDelete,
    canEdit,
  } = useTasks(activityId);

  return (
    <div className="p-6">
      {canCreate && (
        <Button
          onClick={handleCreateTask}
          className="bg-gray-700 text-white hover:bg-red-600 px-4 py-2 rounded-lg flex items-center"
        >
          <Plus className="w-5 h-5 mr-2" />
          New Task
        </Button>
      )}

      {loading && <p className="text-gray-500">Loading...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}

      {!loading && !error ? (
        <div className="rounded-md border">
          <Table>
            <TableHeader className="bg-gray-100">
              <TableRow>
                <TableHead className="font-bold text-gray-600">Title</TableHead>
                <TableHead className="font-bold text-gray-600">
                  Description
                </TableHead>
                <TableHead className="font-bold text-gray-600">
                  Start Date
                </TableHead>
                <TableHead className="font-bold text-gray-600">
                  Due Date
                </TableHead>
                <TableHead className="font-bold text-gray-600">
                  End Date
                </TableHead>
                <TableHead className="font-bold text-gray-600">
                  Deadline
                </TableHead>
                <TableHead className="font-bold text-gray-600">
                  Status
                </TableHead>
                <TableHead className="font-bold text-gray-600">
                  Priority
                </TableHead>
                <TableHead className="font-bold text-gray-600">
                  Channels
                </TableHead>

                <TableHead className="font-bold text-gray-600">User</TableHead>
                <TableHead className="font-bold text-gray-600">
                  Progress
                </TableHead>
                <TableHead className="text-right font-bold text-gray-600">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {detailTask.map((task) => (
                <TableRow key={task.id}>
                  <TableCell>{task.title}</TableCell>
                  <TableCell>{task.description}</TableCell>
                  <TableCell>{task.start_date}</TableCell>
                  <TableCell>{task.due_date}</TableCell>
                  <TableCell>{task.end_date || "Not finished"}</TableCell>
                  <TableCell>{task.deadline || "Not limited"}</TableCell>
                  <TableCell>{task.status.name}</TableCell>
                  <TableCell>{task.priority.name}</TableCell>

                  <TableCell>
                    {task.channels.map((channel) => channel.name).join(", ")}
                  </TableCell>
                  <TableCell>
                    {task.user
                      ? `${task.user.firstname} ${task.user.lastname}`
                      : "Unassigned"}
                  </TableCell>

                  <TableCell>{task.progress}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost">
                          <MoreVertical className="w-5 h-5" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => handleViewTask(task.id)}
                          className="text-gris-500"
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          details
                        </DropdownMenuItem>
                        {canEdit && (
                          <DropdownMenuItem
                            onClick={() => handleViewTask(task.id)}
                            className="text-gray-500"
                          >
                            <Eye className="w-4 h-4 mr-2" /> Details
                          </DropdownMenuItem>
                        )}
                        {canEdit && (
                          <DropdownMenuItem
                            onClick={() => handleUpdateTask(task.id)}
                            className="text-blue-500"
                          >
                            <Edit className="w-4 h-4 mr-2" /> Update
                          </DropdownMenuItem>
                        )}

                        {canDelete && (
                          <DropdownMenuItem
                            onClick={() => {
                              setTaskToDelete(task);
                              setOpenDeleteDialog(true);
                            }}
                            className="text-red-500"
                          >
                            <Trash className="w-4 h-4 mr-2" /> Delete
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <p className="text-gray-500">No tasks found.</p>
      )}

      <Dialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog}>
        <DialogContent>
          <DialogTitle>Confirm Deletion</DialogTitle>
          {taskToDelete && (
            <p>
              Are you sure you want to delete {taskToDelete.firstname}{" "}
              {taskToDelete.lastname}?
            </p>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpenDeleteDialog(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (taskToDelete) {
                  handleDeleteTask(taskToDelete.id);
                  setOpenDeleteDialog(false);
                  setTaskToDelete(null);
                }
              }}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={openSuccessDialog} onOpenChange={setOpenSuccessDialog}>
        <DialogContent>
          <DialogTitle>Success</DialogTitle>
          <DialogDescription>
            The task {deletedTask?.title} of activity{" "}
            {deletedTask?.activity.title} has been deleted successfully.
          </DialogDescription>
          <DialogFooter>
            <Button onClick={() => setOpenSuccessDialog(false)}>OK</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
