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
import { useAuth } from "@/context/AuthContext";
import PaginationComponent from "@/components/Pagination";
import { Input } from "@/components/ui/input";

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
    dataFetched,
    perPage,
    setPerPage,
    currentPage,
    prevPage,
    nextPage,
    setCurrentPage,
    totalPages,
  } = useTasks(activityId);
  const { user, loadingp } = useAuth();
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4 ">
      

        <div className="ml-auto flex items-center gap-2">
          <Input
            type="number"
            min={1}
            value={perPage}
            onChange={(e) => setPerPage(Number(e.target.value))}
            className="w-24"
            placeholder="Per page"
          />
          {canCreate && (
            <Button
              onClick={handleCreateTask}
               variant="outline"
              className="ml-auto bg-black text-white hover:bg-gray-200 border border-gray-300"
            >
              <Plus className="w-5 h-5 mr-2" />
              New Task
            </Button>
          )}
        </div>
      </div>

      {!loading && dataFetched && detailTask.length === 0 && (
        <p className="p-4 text-center text-gray-600">
          No tasks have been created yet. You can start by creating your first
          task.
        </p>
      )}

      {!loading && dataFetched && detailTask.length > 0 && (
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
                <TableHead className="font-bold text-gray-600">RFA</TableHead>
                <TableHead className="font-bold text-gray-600">
                  End Date
                </TableHead>
                {/* <TableHead className="font-bold text-gray-600">
                  Deadline
                </TableHead> */}
                <TableHead className="font-bold text-gray-600">
                  Status
                </TableHead>
              {/*<TableHead className="font-bold text-gray-600">
                  Priority
                </TableHead>*/}
                <TableHead className="font-bold text-gray-600">
                  Channels
                </TableHead>

                <TableHead className="font-bold text-gray-600">Actor</TableHead>
                <TableHead className="font-bold text-gray-600"> %</TableHead>
                <TableHead className="text-right font-bold text-gray-600"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {detailTask.map((task) => (
                <TableRow
                  key={task.id}
                  onClick={() => handleViewTask(task.id)}
                  className="cursor-pointer hover:bg-gray-100"
                >
                  <TableCell>{task.title} </TableCell>
                  <TableCell>{task.description}</TableCell>
                  <TableCell>{task.start_date}</TableCell>
                  <TableCell>{task.due_date}</TableCell>
                  <TableCell>{task.end_date || "Not finished"}</TableCell>
                  {/* <TableCell>{task.deadline || "Not limited"}</TableCell> */}
                  <TableCell>{task.status.name ?? "-"}</TableCell>
                  {/*<TableCell>{task.priority.name}</TableCell>*/}

                  <TableCell>
                    {task.channels.map((channel) => channel.name).join(", ")}
                  </TableCell>
                  <TableCell>
                    {task.user
                      ? `${task.user.firstname} ${task.user.lastname}`
                      : "Unassigned"}
                  </TableCell>

                  <TableCell>{task.progress}%</TableCell>
                  <TableCell className="text-right">
                    {!loadingp &&
                      user.id == task.user.id &&
                      canEdit &&
                      canDelete && (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost">
                              <MoreVertical className="w-5 h-5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {!loadingp &&
                              user.id == task.user.id &&
                              canEdit && (
                                <DropdownMenuItem
                                  onClick={(e) => {
                                    e.stopPropagation(); // Empêche la propagation du clic
                                    handleUpdateTask(task.id);
                                  }}
                                  className="text-blue-500"
                                >
                                  <Edit className="w-4 h-4 mr-2" />
                                  Update
                                </DropdownMenuItem>
                              )}
                            {!loadingp &&
                              canDelete &&
                              user.id == task.user.id && (
                                <DropdownMenuItem
                                  onClick={(e) => {
                                    e.stopPropagation(); // Empêche la propagation du clic
                                    setTaskToDelete(task);
                                    setOpenDeleteDialog(true);
                                  }}
                                  className="text-red-500"
                                >
                                  <Trash className="w-4 h-4 mr-2" />
                                  Delete
                                </DropdownMenuItem>
                              )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
      <PaginationComponent
        currentPage={currentPage}
        totalPages={totalPages}
        prevPage={prevPage}
        nextPage={nextPage}
        setCurrentPage={setCurrentPage}
      />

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
