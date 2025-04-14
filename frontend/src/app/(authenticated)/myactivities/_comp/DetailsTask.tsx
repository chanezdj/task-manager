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
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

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

  // Fonction pour obtenir une couleur aléatoire basée sur le nom du channel
  const getChannelColor = (channelName) => {
    const colors = [
      "bg-blue-100 text-blue-800",
      "bg-green-100 text-green-800",
      "bg-purple-100 text-purple-800",
      "bg-yellow-100 text-yellow-800",
      "bg-pink-100 text-pink-800",
      "bg-indigo-100 text-indigo-800",
    ];
    const index = channelName.length % colors.length;
    return colors[index];
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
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
                <TableHead className="font-bold text-gray-600 min-w-[200px]">
                  Description
                </TableHead>
                <TableHead className="font-bold text-gray-600">Start</TableHead>
                <TableHead className="font-bold text-gray-600">RFA</TableHead>
                <TableHead className="font-bold text-gray-600">End</TableHead>
                <TableHead className="font-bold text-gray-600">
                  Status
                </TableHead>
                <TableHead className="font-bold text-gray-600 min-w-[150px]">
                  Channels
                </TableHead>
                <TableHead className="font-bold text-gray-600">Actor</TableHead>
                <TableHead className="font-bold text-gray-600 w-[120px]">
                  Progress
                </TableHead>
                <TableHead className="font-bold text-gray-600">MD</TableHead>
                <TableHead className="text-right font-bold text-gray-600"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {detailTask.map((task) => (
                <TableRow
                  key={task.id}
                  onClick={() => handleViewTask(task.id)}
                  className="cursor-pointer hover:bg-gray-50"
                >
                  <TableCell className="font-medium">{task.title}</TableCell>
                  <TableCell>
                    <p className="truncate max-w-[200px]">{task.description}</p>
                  </TableCell>
                  <TableCell>{task.start_date}</TableCell>
                  <TableCell>{task.due_date}</TableCell>
                  <TableCell>{task.end_date || "-"}</TableCell>

                  <TableCell>
                    <Badge
                      variant="outline"
                      style={{
                        backgroundColor: task.status?.color
                          ? `${task.status.color}20`
                          : undefined,
                        color: task.status?.color
                          ? task.status.color
                          : undefined,
                        borderColor: task.status?.color
                          ? `${task.status.color}30`
                          : undefined,
                      }}
                      className="capitalize"
                    >
                      {task.status?.name ?? "-"}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {task.channels?.length > 0 ? (
                        task.channels.map((channel) => (
                          <Badge
                            key={channel.id}
                            variant="outline"
                            className={`${getChannelColor(
                              channel.name
                            )} text-xs py-0.5 px-2 rounded-full capitalize`}
                          >
                            {channel.name}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </div>
                  </TableCell>

                  <TableCell>
                    {task.user
                      ? `${task.user.firstname} ${task.user.lastname}`
                      : "Unassigned"}
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress
                        value={task.progress}
                        className="h-2 w-[80px]"
                      />
                      <span className="text-sm font-medium w-8">
                        {task.progress}%
                      </span>
                    </div>
                  </TableCell>

                  <TableCell>{task.mandays}d</TableCell>

                  <TableCell className="text-right">
                    {!loadingp &&
                      user.id == task.user.id &&
                      canEdit &&
                      canDelete && (
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            asChild
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {canEdit && (
                              <DropdownMenuItem
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleUpdateTask(task.id);
                                }}
                              >
                                <Edit className="w-4 h-4 mr-2" />
                                Update
                              </DropdownMenuItem>
                            )}
                            {canDelete && (
                              <DropdownMenuItem
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setTaskToDelete(task);
                                  setOpenDeleteDialog(true);
                                }}
                                className="text-red-600"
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
