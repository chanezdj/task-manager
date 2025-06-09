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
  Plus,
  Filter,
  LoaderIcon,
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
  DialogContent,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import PaginationComponent from "@/components/Pagination";
import { Progress } from "@/components/ui/progress";
import SelectComponent from "@/components/Selectcomponents";

import ExportButton from "@/components/export";
import { ChannelType } from "../../channel/model";

export default function TasksTable() {
  const {
    filteredTasks,
    actor_id,
    loading,
    error,
    visibleColumns,
    allActivitiesTypes,
    allUsers,
    allStatus,
    allChannels,
    setVisibleColumns,
    handleUpdateTask,
    handleDeleteTask,
    taskToDelete,
    setTaskToDelete,
    allServices,
    setOpenSuccessDialog,
    openSuccessDialog,

    openDeleteDialog,
    setOpenDeleteDialog,
    handleCreateTask,
    handleFilterChange,
    canDelete,
    canEdit,
    canCreate,
    showActionsColumn,
    handleViewTask,

    perPage,

    setPerPage,
    currentPage,
    totalPages,
    prevPage,
    nextPage,
    setCurrentPage,
    showFilters,
    setShowFilters,
    applyFilters,
    filtersDraft,
  } = useTaskAction();
  // État pour afficher/cacher les filtres

  const exportData = filteredTasks.map((task) => ({
    ID: task.id,
    Title: task.title,
    Type: task.activity?.type_activity?.name ?? "",
    Activity: task.activity?.title,
    Description: task.description,
    StartDate: task.start_date,
    RFA: task.due_date,
    EndDate: task.end_date ?? "Not finished",
    Status: task.status?.name ?? "",
    Progress: task.progress,
    Mandays: task.mandays,
    Priority: task.priority?.name ?? "Unprioritized ",

    Actor: task.user?.firstname
      ? `${task.user.firstname} ${task.user.lastname}`
      : "", // acteur assigné à la tâche

    Channel: task.channels?.map((c: ChannelType) => c.name).join(", "),
  }));
  const columns = [
    "ID",
    "Title",
    "Activity",
    "Type",
    "Description",
    "StartDate",
    "RFA",
    "EndDate",
    "Status",
    "Progress",
    "Mandays",
    "Priority",
    "Channel",
    "Actor",
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-gray-800">Tasks List</h1>
        <div className="flex items-center gap-2">
          {canCreate && (
            <Button
              onClick={handleCreateTask}
              variant="outline"
              className="bg-black text-white hover:bg-gray-800 border border-gray-300 h-9"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Task
            </Button>
          )}
          <ExportButton data={exportData} fileName="tasks" columns={columns} />
        </div>
      </div>

      {/* Barre d'outils avec recherche à droite */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-4">
        {/* Filtres et colonnes à gauche */}
        <div className="flex items-center gap-2">
          <Button
            onClick={() => setShowFilters(!showFilters)}
            variant="outline"
            className="h-9 flex items-center gap-2"
          >
            <Filter className="w-4 h-4" />
            {showFilters ? "Hide Filters" : "Show Filters"}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-9">
                Columns <ChevronDown className="ml-2 h-4 w-4" />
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
          {showFilters && (
            <>
              <Button
                variant="outline"
                size="sm"
                className="h-9 text-white bg-black"
                onClick={() => {
                  Object.keys(filtersDraft).forEach((key) => {
                    handleFilterChange(key, undefined);
                  });
                }}
              >
                Reset Filters
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-9 text-white bg-black"
                onClick={applyFilters}
              >
                Apply Filters
              </Button>
            </>
          )}
        </div>

        {/* Recherche et pagination à droite */}
        <div className="flex items-center gap-2">
          <div className="relative w-full sm:w-64">
            {showFilters && (
              <>
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-red-600" />
                </div>

                <Input
                  placeholder="Search by Activity title..."
                  value={filtersDraft.activity_title || ""}
                  onChange={(e) =>
                    handleFilterChange("activity_title", e.target.value)
                  }
                  className="pl-8 h-9"
                />
              </>
            )}
          </div>

          <div className="relative">
            <Input
              type="number"
              min={1}
              value={perPage}
              onChange={(e) => setPerPage(Number(e.target.value))}
              className="w-20 h-9 text-sm pl-8"
              placeholder="Per page"
            />
          </div>
        </div>
      </div>

      {/* Filtres avancés - Apparaissent seulement quand showFilters est true */}
      {showFilters && (
        <div className="bg-gray-50 p-4 rounded-lg mb-5 border border-gray-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Type Activity Selector */}
            <div className="space-y-1">
              <SelectComponent
                options={allActivitiesTypes.map((type) => ({
                  value: type.id,
                  label: type.name,
                }))}
                value={filtersDraft.type_activity || null}
                onChange={(value) =>
                  handleFilterChange("type_activity", value as number)
                }
                placeholder="Select type"
                className="h-9 text-sm"
              />
            </div>

            {/* Actors Select */}
            <div className="space-y-1">
              <SelectComponent
                options={allUsers.map((user) => ({
                  value: user.id as number,
                  label: `${user.firstname} ${user.lastname}`,
                }))}
                value={filtersDraft.user_id || null}
                onChange={(value) =>
                  handleFilterChange("user_id", value as number)
                }
                placeholder="Select actor"
                //isSearchable
                className="h-9 text-sm"
              />
            </div>

            {/* Status Select */}
            <div className="space-y-1">
              <SelectComponent
                options={allStatus.map((status) => ({
                  value: status.id,
                  label: status.name,
                }))}
                value={filtersDraft.status_id || null}
                onChange={(value) =>
                  handleFilterChange("status_id", value as number)
                }
                placeholder="Select status"
                className="h-9 text-sm"
              />
            </div>

            {/* Channel Select */}
            <div className="space-y-1">
              <SelectComponent
                options={allChannels.map((Channel) => ({
                  value: Channel.id,
                  label: Channel.name,
                }))}
                value={filtersDraft.channel_id || null}
                onChange={(value) =>
                  handleFilterChange("channel_id", value as number)
                }
                placeholder="Select channel"
                className="h-9 text-sm"
              />
            </div>
            <div className="space-y-1">
              <SelectComponent
                options={allServices.map((service) => ({
                  value: service.id as number,
                  label: service.name,
                }))}
                value={filtersDraft.service_id || null}
                onChange={(value) =>
                  handleFilterChange("service_id", value as number)
                }
                placeholder="Select service"
                //isSearchable
                className="h-10 text-sm"
              />
            </div>
          </div>
        </div>
      )}
      <div className="flex justify-center items-center">
        {loading && <LoaderIcon className="w-6 h-6 animate-spin" />}
        {error && <p className="text-red-500 text-center">Error: {error}</p>}
      </div>

      {!loading && !error && filteredTasks.length > 0 ? (
        <div className="rounded-md border">
          <Table>
            <TableHeader className="bg-gray-100">
              <TableRow>
                {visibleColumns.type_activity && (
                  <TableHead className="font-bold text-gray-600 text-xs">
                    Type Activity
                  </TableHead>
                )}
                {visibleColumns.activity && (
                  <TableHead className="font-bold text-gray-600 text-xs">
                    Activity
                  </TableHead>
                )}
                {visibleColumns.user && (
                  <TableHead className="font-bold text-gray-600 text-xs">
                    Actor
                  </TableHead>
                )}
                {visibleColumns.title && (
                  <TableHead className="font-bold text-gray-600 text-xs">
                    Title
                  </TableHead>
                )}
                {visibleColumns.description && (
                  <TableHead className="font-bold text-gray-600 text-xs">
                    Description
                  </TableHead>
                )}
                {visibleColumns.start_date && (
                  <TableHead className="font-bold text-gray-600 text-xs">
                    Start_Date
                  </TableHead>
                )}
                {visibleColumns.due_date && (
                  <TableHead className="font-bold text-gray-600 text-xs">
                    R_F_A
                  </TableHead>
                )}
                {visibleColumns.end_date && (
                  <TableHead className="font-bold text-gray-600 text-xs">
                    End_Date
                  </TableHead>
                )}
                {visibleColumns.status && (
                  <TableHead className="font-bold text-gray-600 text-xs">
                    Status
                  </TableHead>
                )}

                {visibleColumns.priority && (
                  <TableHead className="font-bold text-gray-600 text-xs">
                    Priority
                  </TableHead>
                )}
                {visibleColumns.channels && (
                  <TableHead className="font-bold text-gray-600 text-xs">
                    Channels
                  </TableHead>
                )}
                {visibleColumns.progress && (
                  <TableHead className="font-bold text-gray-600 text-xs">
                    Progress
                  </TableHead>
                )}
                {visibleColumns.mandays && (
                  <TableHead className="font-bold text-gray-600 text-xs">
                    MD
                  </TableHead>
                )}
                {showActionsColumn && (
                  <TableHead className="text-right font-bold text-gray-600 text-xs">
                    Actions
                  </TableHead>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTasks.map((task) => (
                <TableRow
                  key={task.id}
                  onClick={() => handleViewTask(task.id.toString())}
                  className="cursor-pointer hover:bg-gray-50"
                >
                  {visibleColumns.type_activity && (
                    <TableCell className="text-sm">
                      {task.activity?.type_activity?.name ?? "Unassigned"}
                    </TableCell>
                  )}
                  {visibleColumns.activity && (
                    <TableCell className="text-sm">
                      {task.activity?.title ?? "Unassigned"}
                    </TableCell>
                  )}
                  {visibleColumns.user && (
                    <TableCell className="font-bold">
                      {task.user
                        ? `${task.user.firstname} ${task.user.lastname}`
                        : "Unassigned"}
                    </TableCell>
                  )}
                  {visibleColumns.title && (
                    <TableCell className="text-sm">{task.title}</TableCell>
                  )}
                  {visibleColumns.description && (
                    <TableCell className="text-sm">
                      {task.description}
                    </TableCell>
                  )}
                  {visibleColumns.start_date && (
                    <TableCell className="text-sm">{task.start_date}</TableCell>
                  )}
                  {visibleColumns.due_date && (
                    <TableCell className="text-sm">{task.due_date}</TableCell>
                  )}
                  {visibleColumns.end_date && (
                    <TableCell className="text-sm">
                      {task.end_date ? task.end_date : "Not finished"}
                    </TableCell>
                  )}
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
                  {visibleColumns.priority && (
                    <TableCell className="text-sm">
                      {task.priority?.name ?? "Unprioritized"}
                    </TableCell>
                  )}

                  {visibleColumns.channels && (
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {task.channels && task.channels.length > 0 ? (
                          task.channels.map((channel: ChannelType) => (
                            <Badge
                              key={`${task.id}-${channel.id}`}
                              variant="outline"
                              className="bg-pink-100 text-pink-800 text-xs py-0.5 px-2 rounded-full capitalize"
                            >
                              {channel.name}
                            </Badge>
                          ))
                        ) : (
                          <span className="text-gray-400">no channels</span>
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
                    <TableCell className="text-sm">
                      {task.mandays ?? 0} days{" "}
                    </TableCell>
                  )}
                  {showActionsColumn &&
                    task.activity?.service_id == actor_id && (
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {canEdit &&
                              task.activity?.service_id == actor_id && (
                                <DropdownMenuItem
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleUpdateTask(task.id.toString());
                                  }}
                                  className="text-blue-500 text-sm"
                                >
                                  <Edit className="w-4 h-4 mr-2" />
                                  Update
                                </DropdownMenuItem>
                              )}
                            {canDelete &&
                              task.activity?.service_id == actor_id && (
                                <DropdownMenuItem
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setTaskToDelete(task);
                                    setOpenDeleteDialog(true);
                                  }}
                                  className="text-red-500 text-sm"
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
              Are you sure you want to delete {taskToDelete.title} of activity{" "}
              {taskToDelete?.activity?.title} ?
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
                  handleDeleteTask(taskToDelete.id.toString());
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
            The task has been deleted successfully.
          </DialogDescription>
          <DialogFooter>
            <Button onClick={() => setOpenSuccessDialog(false)}>OK</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
