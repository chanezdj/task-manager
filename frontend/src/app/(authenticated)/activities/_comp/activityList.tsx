"use client";

import { useState } from "react";

import { useActivityList } from "@/app/(authenticated)/activities/view-model";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/input";
import {
  MoreVertical,
  Search,
  ChevronDown,
  Edit,
  Trash,
  Plus,
  Eye,
  LoaderCircleIcon,
  LoaderPinwheelIcon,
  LoaderPinwheel,
  LoaderIcon,
  Gauge,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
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
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import ActivityPagination from "@/components/Pagination";
import PaginationComponent from "@/components/Pagination";
import SelectMonth from "@/components/SelectMonth";

export default function ActivityList() {
  const {
    activities,
    loading,
    error,
    handleUpdateActivity,
    handleDeleteActivity,
    handleCreateActivity,
    filteredActivities,
    openDeleteDialog,
    setOpenDeleteDialog,
    openSuccessDialog,
    setOpenSuccessDialog,
    handleViewActivity,
    activityToDelete,
    setActivityToDelete,
    visibleColumns,
    setVisibleColumns,
    search,
    setSearch,
    canCreate,
    canDelete,
    canEdit,
    showActionsColumn,
    currentPage,
    totalPages,
    handleFilterChange,
    setCurrentPage,
    nextPage,
    prevPage,
    filters,
    perPage,
    setPerPage,
  } = useActivityList();
  return (
    <div className="p-6 w-full">
      {/* Première ligne : Titre + Boutons */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-gray-700">All Activities</h1>

        <div className="flex items-center gap-4">
          {/* Input "Items per page" déplacé ici à droite */}
          <div className="flex items-center gap-2">
            <label
              htmlFor="perPage"
              className="text-sm text-muted-foreground whitespace-nowrap"
            >
              Items per page:
            </label>
            <Input
              id="perPage"
              type="number"
              min={1}
              max={100}
              value={perPage}
              onChange={(e) => {
                const value = Math.min(
                  100,
                  Math.max(1, Number(e.target.value))
                );
                setPerPage(value);
              }}
              className="w-20 text-center"
            />
          </div>

          {canCreate && (
            <Button
              onClick={handleCreateActivity}
              variant="outline"
              className="bg-black text-white dark:text-white hover:bg-gray-200 border border-gray-300"
            >
              <Plus className="w-5 h-5 mr-2" />
              New Activity
            </Button>
          )}
        </div>
      </div>

      {/* Barre de filtres en une seule ligne */}
      <div className="flex flex-nowrap overflow-x-auto items-center gap-2 mb-4">
        <Input
          placeholder="By Title"
          value={filters.title || ""}
          onChange={(e) => handleFilterChange("title", e.target.value)}
        />
        <Input
          placeholder="By Type"
          value={filters.typeActivity || ""}
          onChange={(e) => handleFilterChange("typeActivity", e.target.value)}
        />

        <Input
          placeholder="Status"
          value={filters.status || ""}
          onChange={(e) => handleFilterChange("status", e.target.value)}
        />
        <Input
          placeholder="By Service"
          value={filters.service || ""}
          onChange={(e) => handleFilterChange("service", e.target.value)}
        />
        <SelectMonth
          value={filters.month || ""}
          onSelect={(month) => handleFilterChange("month", month)}
        />
        <Input
          type="number"
          placeholder="By Year"
          value={filters.year || ""}
          onChange={(e) => handleFilterChange("year", e.target.value)}
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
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

      <div className="flex justify-center items-center">
        {loading && <LoaderIcon className="w-6 h-6 animate-spin" />}

        {error && <p className="text-red-500 text-center">Error: {error}</p>}
      </div>
      {!loading && !error && filteredActivities.length > 0 ? (
        <>
          <div className="overflow-x-auto rounded-md border w-full">
            <Table className="table-auto w-full">
              <TableHeader className="bg-gray-100 dark:bg-gray-900  text-sm">
                <TableRow>
                  {visibleColumns.ID && (
                    <TableHead className=" text-left text-black  ">
                      ID
                    </TableHead>
                  )}
                  {visibleColumns.Title && (
                    <TableHead className=" text-left text-black  ">
                      Title
                    </TableHead>
                  )}
                  {visibleColumns.TypeActivityId && (
                    <TableHead className=" text-left text-black">
                      Type Activity
                    </TableHead>
                  )}

                  {visibleColumns.Description && (
                    <TableHead className=" text-left text-black ">
                      Description
                    </TableHead>
                  )}
                  {visibleColumns.StartDate && (
                    <TableHead className=" text-left text-black">
                      Start_date
                    </TableHead>
                  )}
                  {visibleColumns.DueDate && (
                    <TableHead className=" text-left text-black">RFA</TableHead>
                  )}
                  {visibleColumns.EndDate && (
                    <TableHead className=" text-left text-black">
                      End_date
                    </TableHead>
                  )}
                  {visibleColumns.launch_date && (
                    <TableHead className=" text-left text-black">
                      launch_date
                    </TableHead>
                  )}
                  {visibleColumns.Status && (
                    <TableHead className=" text-left text-black">
                      Status
                    </TableHead>
                  )}

                  {visibleColumns.mandays && (
                    <TableHead className=" text-left text-black">
                      Mandays
                    </TableHead>
                  )}
                  {visibleColumns.weight && (
                    <TableHead className=" text-left text-black">
                      Weight
                    </TableHead>
                  )}
                  {visibleColumns.ServiceId && (
                    <TableHead className=" text-left text-black">
                      Service
                    </TableHead>
                  )}

                  {showActionsColumn && (
                    <TableHead className="text-right">Actions</TableHead>
                  )}
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredActivities.map((activity) => (
                  <TableRow
                    key={activity.id}
                    onClick={() => handleViewActivity(activity.id)} // Ajouter l'événement onClick ici pour rediriger
                    className="cursor-pointer hover:bg-gray-100"
                  >
                    {visibleColumns.ID && <TableCell>{activity.id}</TableCell>}
                    {visibleColumns.Title && (
                      <TableCell className="font-semibold text-gray-900">
                        {activity.title}
                      </TableCell>
                    )}
                    {visibleColumns.TypeActivityId && (
                      <TableCell>{activity.type_activity.name}</TableCell>
                    )}

                    {visibleColumns.Description && (
                      <TableCell>{activity.description}</TableCell>
                    )}
                    {visibleColumns.StartDate && (
                      <TableCell>{activity.start_date}</TableCell>
                    )}
                    {visibleColumns.DueDate && (
                      <TableCell>{activity.due_date}</TableCell>
                    )}
                    {visibleColumns.EndDate && (
                      <TableCell>
                        {activity.end_date || "Not finished"}
                      </TableCell>
                    )}
                    {visibleColumns.launch_date && (
                      <TableCell>
                        {activity.launch_date || "Not launched"}
                      </TableCell>
                    )}
                    {visibleColumns.Status && (
                      <TableCell align="left" style={{ minWidth: "120px" }}>
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            padding: "4px 12px",
                            backgroundColor: activity.status?.color
                              ? `${activity.status.color}20`
                              : "#f5f5f5",
                            color: activity.status?.color
                              ? activity.status.color
                              : "#555",
                            border: activity.status?.color
                              ? `1px solid ${activity.status.color}30`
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
                          {activity.status?.name ?? "-"}
                        </span>
                      </TableCell>
                    )}

                    {visibleColumns.mandays && (
                      <TableCell>{activity.mandays} days</TableCell>
                    )}

                    {visibleColumns.weight && (
                      <TableCell>
                        <span
                          style={{
                            display: "inline-block",
                            padding: "6px 14px",
                            borderRadius: "8px",
                            fontWeight: "bold",
                          }}
                        >
                          {/* Icône colorée dynamiquement */}
                          <Gauge
                            style={{
                              color: activity.weight?.color ?? "#cccccc",
                              fontSize: "20px",
                            }}
                          />
                          {activity.weight?.name ?? ""}
                        </span>
                      </TableCell>
                    )}
                    {visibleColumns.ServiceId && (
                      <TableCell>{activity.service.name}</TableCell>
                    )}
                    {showActionsColumn && (
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="w-5 h-5 text-gray-600" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {canEdit && (
                              <DropdownMenuItem
                                onClick={(e) => {
                                  e.stopPropagation(); // Empêche la propagation du clic
                                  handleUpdateActivity(activity.id);
                                }}
                                className="text-blue-500"
                              >
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                            )}
                            {canDelete && (
                              <DropdownMenuItem
                                onClick={(e) => {
                                  e.stopPropagation(); // Empêche la propagation du clic
                                  setActivityToDelete(activity);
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
          {/* Pagination */}
          <PaginationComponent
            currentPage={currentPage}
            totalPages={totalPages}
            prevPage={prevPage}
            nextPage={nextPage}
            setCurrentPage={setCurrentPage}
          />
        </>
      ) : (
        !loading &&
        !error && (
          <p className="text-gray-500 text-center">No Activities found.</p>
        )
      )}

      <Dialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog}>
        <DialogContent>
          <DialogTitle>Confirm Deletion</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this activity? This action cannot be
            undone.
          </DialogDescription>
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
                if (activityToDelete !== null) {
                  handleDeleteActivity(activityToDelete);
                }
                setOpenDeleteDialog(false);
                setOpenSuccessDialog(true);
                setActivityToDelete(null);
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
            The Activity was deleted successfully.
          </DialogDescription>
          <DialogFooter>
            <Button onClick={() => setOpenSuccessDialog(false)}>OK</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
