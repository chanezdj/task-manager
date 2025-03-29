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
    search,
    setSearch,
    canCreate,
    canDelete,
    canEdit,
    currentPage,
    totalPages,
    perPage,
    setPerPage,
    setCurrentPage,
    nextPage,
    prevPage,
  } = useActivityList(); // Correction de la faute de frappe

  return (
    <div className="p-6 w-full">
      <h1 className="text-2xl font-bold mb-4">Activities</h1>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2 w-full max-w-md">
          <Search className="w-5 h-5 text-gray-500" />
          <Input
            type="text"
            placeholder="Search Activity..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full"
          />
        </div>

        {canCreate && (
          <Button
            onClick={handleCreateActivity}
            variant="outline"
            className="ml-auto bg-gray-100 text-gray-900 hover:bg-gray-200 border border-gray-300"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Activity
          </Button>
        )}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="ml-4">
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
              <TableHeader className="bg-gray-100">
                <TableRow>
                  {visibleColumns.ID && (
                    <TableHead className="text-left">ID</TableHead>
                  )}
                  {visibleColumns.Title && (
                    <TableHead className="text-left">Title</TableHead>
                  )}
                  {visibleColumns.Description && (
                    <TableHead className="text-left">Description</TableHead>
                  )}
                  {visibleColumns.StartDate && (
                    <TableHead className="text-left">Start Date</TableHead>
                  )}
                  {visibleColumns.DueDate && (
                    <TableHead className="text-left">Due Date</TableHead>
                  )}
                  {visibleColumns.EndDate && (
                    <TableHead className="text-left">End Date</TableHead>
                  )}
                  {visibleColumns.Status && (
                    <TableHead className="text-left">Status</TableHead>
                  )}
                  {visibleColumns.ServiceId && (
                    <TableHead className="text-left">Service</TableHead>
                  )}
                  {visibleColumns.TypeActivityId && (
                    <TableHead className="text-left">Type Activity</TableHead>
                  )}
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredActivities.map((activity) => (
                  <TableRow key={activity.id}>
                    {visibleColumns.ID && <TableCell>{activity.id}</TableCell>}
                    {visibleColumns.Title && (
                      <TableCell>{activity.title}</TableCell>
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
                      <TableCell>{activity.end_date || "-"}</TableCell>
                    )}
                    {visibleColumns.Status && (
                      <TableCell>{activity.status}</TableCell>
                    )}
                    {visibleColumns.ServiceId && (
                      <TableCell>{activity.service.name}</TableCell>
                    )}
                    {visibleColumns.TypeActivityId && (
                      <TableCell>{activity.type_activity.name}</TableCell>
                    )}

                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="w-5 h-5 text-gray-600" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => handleViewActivity(activity.id)}
                            className="text-gray-500"
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            details
                          </DropdownMenuItem>
                          {canEdit && (
                            <DropdownMenuItem
                              onClick={() => handleUpdateActivity(activity.id)}
                              className="text-blue-500"
                            >
                              <Edit className="w-4 h-4 mr-2" />
                              Update
                            </DropdownMenuItem>
                          )}
                          {canDelete && (
                            <DropdownMenuItem
                              onClick={() => {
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
