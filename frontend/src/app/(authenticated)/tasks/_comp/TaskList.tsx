"use client";

import { useTaskAction } from "@/app/(authenticated)/tasks/view-model";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  MoreVertical,
  Search,
  ChevronDown,
  Edit,
  Trash,
  Eye,
  Plus,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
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
import PaginationComponent from "@/components/Pagination";
import { Progress } from "@/components/ui/progress";

export default function TasksTable() {
  const {
    filteredTasks,
    search,
    setSearch,
    loading,
    error,
    visibleColumns,
    setVisibleColumns,
    handleUpdateTask,
    handleDeleteTask,
    taskToDelete,
    setTaskToDelete,
    setOpenSuccessDialog,
    openSuccessDialog,
    deletedTask,
    openDeleteDialog,
    setOpenDeleteDialog,
    handleCreateTask,
    handleFilterChange,
    canDelete,
    canEdit,
    canCreate,
    showActionsColumn,
    handleViewTask,
    filters,
    perPage,
    setPerPage,
    currentPage,
    totalPages,
    prevPage,
    nextPage,
    setCurrentPage,
  } = useTaskAction();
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
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-gray-800">Tasks List</h1>
        <div className="flex items-center space-x-2">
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
          <Input
            type="number"
            min={1}
            value={perPage}
            onChange={(e) => setPerPage(Number(e.target.value))}
            className="w-24"
            placeholder="Per page"
          />
          {/* <Search className="w-5 h-5 text-red-600" />
          <Input
            type="text"
            placeholder="Fast Search ..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-64 e border border-gray-300 rounded-lg px-3 py-2 shadow-sm"
          /> */}
        </div>
      </div>
      {/* Filtres et actions */}
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="flex gap-2">
          <Input
            placeholder="Type Activity"
            value={filters.type_activity || ""}
            onChange={(e) =>
              handleFilterChange("type_activity", e.target.value)
            }
          />
          <Input
            placeholder="Activity Title"
            value={filters.activity_title || ""}
            onChange={(e) =>
              handleFilterChange("activity_title", e.target.value)
            }
          />

          <Input
            placeholder="Actor"
            value={filters.user_name || ""}
            onChange={(e) => handleFilterChange("user_name", e.target.value)}
          />
          <Input
            placeholder="Status"
            value={filters.status || ""}
            onChange={(e) => handleFilterChange("status", e.target.value)}
          />
          <Input
            placeholder="Channel"
            value={filters.channel || ""}
            onChange={(e) => handleFilterChange("channel", e.target.value)}
          />
         {/* <Input
            placeholder="Priority"
            value={filters.priority || ""}
            onChange={(e) => handleFilterChange("priority", e.target.value)}
          />*/}
        </div>

        <div className="flex items-center gap-2">
          {/* Column settings button */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="ml-auto">
                Columns <ChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {Object.keys(visibleColumns).map((key) => (
                <DropdownMenuCheckboxItem
                  key={key}
                  checked={visibleColumns[key as keyof typeof visibleColumns]}
                  onCheckedChange={() =>
                    setVisibleColumns((prev) => ({
                      ...prev,
                      [key]: !prev[key as keyof typeof visibleColumns],
                    }))
                  }
                >
                  {key.charAt(0).toUpperCase() + key.slice(1).replace("_", " ")}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      {loading && <p className="text-gray-500">Loading...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}

      {!loading && !error && filteredTasks.length > 0 ? (
        <div className="rounded-md border">
          <Table>
            <TableHeader className="bg-gray-100">
              <TableRow>
                {visibleColumns.type_activity && (
                  <TableHead className="font-bold text-gray-600">
                    Type Activity
                  </TableHead>
                )}
                {visibleColumns.activity && (
                  <TableHead className="font-bold text-gray-600">
                    Activity
                  </TableHead>
                )}
                {visibleColumns.user && (
                  <TableHead className="font-bold text-gray-600">
                    Actor
                  </TableHead>
                )}
                {visibleColumns.title && (
                  <TableHead className="font-bold text-gray-600">
                    title
                  </TableHead>
                )}
                {visibleColumns.description && (
                  <TableHead className="font-bold text-gray-600">
                    description
                  </TableHead>
                )}
                {visibleColumns.start_date && (
                  <TableHead className="font-bold text-gray-600">
                    start_date
                  </TableHead>
                )}
                {visibleColumns.due_date && (
                  <TableHead className="font-bold text-gray-600">RFA</TableHead>
                )}
                {visibleColumns.end_date && (
                  <TableHead className="font-bold text-gray-600">
                    end_date
                  </TableHead>
                )}
                {/*visibleColumns.deadline && (
                  <TableHead className="font-bold text-gray-600">
                    deadline
                  </TableHead>
                )*/}
                {visibleColumns.status && (
                  <TableHead className="font-bold text-gray-600">
                    status
                  </TableHead>
                )}
                {/*visibleColumns.priority && (
                  <TableHead className="font-bold text-gray-600">
                    Priority
                  </TableHead>
                )*/}

                {visibleColumns.channels && (
                  <TableHead className="font-bold text-gray-600">
                    channels
                  </TableHead>
                )}
                {visibleColumns.progress && (
                  <TableHead className="font-bold text-gray-600">
                  Progress
                  </TableHead>
                )}
                {visibleColumns.mandays && (
                  <TableHead className="font-bold text-gray-600">
                    MD
                  </TableHead>
                )}
                {showActionsColumn && (
                  <TableHead className="text-right font-bold text-gray-600">
                    Actions
                  </TableHead>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTasks.map((task) => (
                <TableRow
                  key={task.id}
                  onClick={() => handleViewTask(task.id)} // Ajouter l'événement onClick ici pour rediriger
                  className="cursor-pointer hover:bg-gray-200"
                >
                  {visibleColumns.type_activity && (
                    <TableCell>
                      {task.activity?.type_activity.name ?? "Unassigned"}
                    </TableCell>
                  )}
                  {visibleColumns.activity && (
                    <TableCell>
                      {task.activity?.title ?? "Unassigned"}
                    </TableCell>
                  )}
                  {visibleColumns.user && (
                    <TableCell>
                      {task.user
                        ? `${task.user.firstname} ${task.user.lastname}`
                        : "Unassigned"}
                    </TableCell>
                  )}
                  {visibleColumns.title && <TableCell>{task.title}</TableCell>}
                  {visibleColumns.description && (
                    <TableCell>{task.description}</TableCell>
                  )}
                  {visibleColumns.start_date && (
                    <TableCell>{task.start_date}</TableCell>
                  )}
                  {visibleColumns.due_date && (
                    <TableCell>{task.due_date}</TableCell>
                  )}
                  {visibleColumns.end_date && (
                    <TableCell>
                      {task.end_date ? task.end_date : "Not finished"}
                    </TableCell>
                  )}
                  {/*visibleColumns.deadline && (
                    <TableCell>
                      {task.deadline ? task.deadline : "Not limited"}
                    </TableCell>
                  )*/}
                  {visibleColumns.status && (
                    <TableCell align="left" style={{ minWidth: "120px" }}>
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          padding: "4px 12px",
                          backgroundColor: task.status?.color
                            ? `${task.status.color}20`
                            : "#f5f5f5",
                          color: task.status?.color
                            ? task.status.color
                            : "#555",
                          border: task.status?.color
                            ? `1px solid ${task.status.color}30`
                            : "1px solid #ddd",
                          borderRadius: "16px",
                          fontWeight: "600",
                          fontSize: "0.75rem",
                          lineHeight: 1,
                          textTransform: "capitalize",
                          letterSpacing: "0.5px",
                          whiteSpace: "nowrap",
                          boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                        }}
                      >
                        {task.status?.name ?? "-"}
                      </span>
                    </TableCell>
                  )}
                  {/*visibleColumns.priority && (
                    <TableCell>{task.priority.name}</TableCell>
                  )*/}
                  {visibleColumns.channels && (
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
                  )}
                  {visibleColumns.progress && (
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
                  )}
                  {visibleColumns.mandays && (
                    <TableCell>{task.mandays ?? 0} days </TableCell>
                  )}
                  {showActionsColumn && (
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost">
                            <MoreVertical className="w-5 h-5" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {canEdit && (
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
                          {canDelete && (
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
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        !loading && !error && <p className="text-gray-500">No tasks found.</p>
      )}
      <PaginationComponent
        currentPage={currentPage}
        totalPages={totalPages}
        prevPage={prevPage}
        nextPage={nextPage}
        setCurrentPage={setCurrentPage}
      />
      {/* Boîte de dialogue de suppression */}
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
                  setOpenDeleteDialog(false); // Fermer la boîte de dialogue après suppression
                  setTaskToDelete(null); // Réinitialiser l'utilisateur à supprimer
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
