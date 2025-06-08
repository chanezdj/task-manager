"use client";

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
  LoaderIcon,
  Gauge,
  Filter,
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
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import PaginationComponent from "@/components/Pagination";
import SelectMonth from "@/components/SelectMonth";

import SelectComponent from "@/components/Selectcomponents";
import ExportButton from "@/components/export";

export default function ActivityList() {
  const {
    loading,
    error,
    allServices,
    allStatus,
    allActivitiesTypes,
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
    canCreateOnly,
    canEditOnly,
    canDeleteOnly,
    canCreate,
    canDelete,
    canEdit,
    actor_id,
    showActionsColumn,
    currentPage,
    totalPages,
    handleFilterChange,
    setCurrentPage,
    nextPage,
    prevPage,
    filtersDraft,
    showFilters,
    setShowFilters,
    applyFilters,
    perPage,
    showOnly,

    setPerPage,
  } = useActivityList();

  // 1. Préparation des données exportables
  const exportData = filteredActivities.map((act) => ({
    ID: act.id,
    Title: act.title,
    Type: act.type_activity?.name ?? "",
    Description: act.description,
    StartDate: act.start_date,
    DueDate: act.due_date,
    EndDate: act.end_date ?? "Not finished",
    launch_date: act.launch_date ?? "Not launched",
    Status: act.status?.name ?? "",
    Mandays: act.mandays,
    Weight: act.weight?.name ?? "",
    Service: act.service?.name ?? "",
  }));

  const columns = [
    "ID",
    "Title",
    "Type",
    "Description",
    "StartDate",
    "DueDate",
    "EndDate",
    "launch_date",
    "Status",
    "Mandays",
    "Weight",
    "Service",
  ];

  return (
    <div className="p-6 w-full">
      {/* En-tête */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-gray-800">All Activities</h1>
        <div className="flex items-center gap-2">
          {(canCreate || canCreateOnly) && (
            <Button
              onClick={handleCreateActivity}
              variant="outline"
              className="bg-black text-white hover:bg-gray-800 border border-gray-300 h-9"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Activity
            </Button>
          )}
          <ExportButton
            data={exportData}
            fileName="activities"
            columns={columns}
          />
        </div>
      </div>

      {/* Barre d'outils */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-4">
        {/* Partie gauche - Filtres et colonnes */}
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
          {/* Bouton Reset ajouté ici */}
          {showFilters && (
            <>
              <Button
                variant="outline"
                size="sm"
                className="h-9 text-black bg-gray-200"
                onClick={() => {
                  Object.keys(filtersDraft).forEach((key) => {
                    handleFilterChange(key, null);
                    applyFilters();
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

        {/* Partie droite - Recherche et pagination */}
        <div className="flex items-center gap-2">
          <div className="relative w-full sm:w-64">
            {showFilters && (
              <>
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-red-600" />
                </div>

                <Input
                  placeholder="Search by title..."
                  value={filtersDraft.title || ""}
                  onChange={(e) => handleFilterChange("title", e.target.value)}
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

      {/* Filtres avancés */}
      {showFilters && (
        <div className="bg-gray-50 p-4 rounded-lg mb-5 border border-gray-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Type Program Selector */}
            <div className="space-y-1">
              <SelectComponent
                options={allActivitiesTypes.map((type) => ({
                  value: type.id,
                  label: type.name,
                }))}
                value={filtersDraft.typeActivity_id || null}
                onChange={(value) =>
                  handleFilterChange(
                    "typeActivity_id",
                    value !== null ? String(value) : null
                  )
                }
                placeholder="Select type"
                className="h-9 text-sm"
              />
            </div>

            {/* Service Select */}
            <div className="space-y-1">
              <SelectComponent
                options={allServices.map((service) => ({
                  value: service.id as number,
                  label: service.name,
                }))}
                value={filtersDraft.service_id || null}
                onChange={(value) =>
                  handleFilterChange(
                    "service_id",
                    value !== null ? String(value) : null
                  )
                }
                placeholder="Select service"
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
                  handleFilterChange(
                    "status_id",
                    value !== null ? String(value) : null
                  )
                }
                placeholder="Select status"
                className="h-9 text-sm"
              />
            </div>

            {/* Month Select */}
            <div className="space-y-1">
              <SelectMonth
                value={filtersDraft.month || ""}
                onSelect={(month) => handleFilterChange("month", month)}
                //className="h-9 text-sm"
              />
            </div>

            {/* Year Input */}

            <Input
              type="number"
              placeholder="Year"
              value={filtersDraft.year || ""}
              onChange={(e) => handleFilterChange("year", e.target.value)}
              className="h-9 text-sm"
            />
          </div>
        </div>
      )}

      {/* État de chargement et erreur */}
      <div className="flex justify-center items-center">
        {loading && <LoaderIcon className="w-6 h-6 animate-spin" />}
        {error && <p className="text-red-500 text-center">Error: {error}</p>}
      </div>

      {/* Tableau */}
      {!loading && !error && filteredActivities.length > 0 ? (
        <>
          <div className="rounded-md border">
            <Table>
              <TableHeader className="bg-gray-100">
                <TableRow>
                  {visibleColumns.ID && (
                    <TableHead className="font-bold text-gray-600 text-xs">
                      ID
                    </TableHead>
                  )}
                  {visibleColumns.Title && (
                    <TableHead className="font-bold text-gray-600 text-xs">
                      Title
                    </TableHead>
                  )}
                  {visibleColumns.TypeActivityId && (
                    <TableHead className="font-bold text-gray-600 text-xs">
                      Type Activity
                    </TableHead>
                  )}
                  {visibleColumns.Description && (
                    <TableHead className="font-bold text-gray-600 text-xs">
                      Description
                    </TableHead>
                  )}
                  {visibleColumns.StartDate && (
                    <TableHead className="font-bold text-gray-600 text-xs">
                      Start Date
                    </TableHead>
                  )}
                  {visibleColumns.DueDate && (
                    <TableHead className="font-bold text-gray-600 text-xs">
                      RFA
                    </TableHead>
                  )}
                  {visibleColumns.EndDate && (
                    <TableHead className="font-bold text-gray-600 text-xs">
                      End Date
                    </TableHead>
                  )}
                  {visibleColumns.launch_date && (
                    <TableHead className="font-bold text-gray-600 text-xs">
                      Launch Date
                    </TableHead>
                  )}
                  {visibleColumns.Status && (
                    <TableHead className="font-bold text-gray-600 text-xs">
                      Status
                    </TableHead>
                  )}
                  {visibleColumns.mandays && (
                    <TableHead className="font-bold text-gray-600 text-xs">
                      Mandays
                    </TableHead>
                  )}
                  {visibleColumns.weight && (
                    <TableHead className="font-bold text-gray-600 text-xs">
                      Weight
                    </TableHead>
                  )}
                  {visibleColumns.ServiceId && (
                    <TableHead className="font-bold text-gray-600 text-xs">
                      Service
                    </TableHead>
                  )}
                  {(showActionsColumn || showOnly) && (
                    <TableHead className="text-right font-bold text-gray-600 text-xs">
                      Actions
                    </TableHead>
                  )}
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredActivities.map((activity) => (
                  <TableRow
                    key={activity.id}
                    onClick={() => handleViewActivity(activity.id)}
                    className="cursor-pointer hover:bg-gray-50"
                  >
                    {visibleColumns.ID && (
                      <TableCell className="text-sm">{activity.id}</TableCell>
                    )}
                    {visibleColumns.Title && (
                      <TableCell className="text-sm font-semibold">
                        {activity.title}
                      </TableCell>
                    )}
                    {visibleColumns.TypeActivityId && (
                      <TableCell className="text-sm">
                        {activity.type_activity.name}
                      </TableCell>
                    )}
                    {visibleColumns.Description && (
                      <TableCell className="text-sm">
                        {activity.description}
                      </TableCell>
                    )}
                    {visibleColumns.StartDate && (
                      <TableCell className="text-sm">
                        {activity.start_date}
                      </TableCell>
                    )}
                    {visibleColumns.DueDate && (
                      <TableCell className="text-sm">
                        {activity.due_date}
                      </TableCell>
                    )}
                    {visibleColumns.EndDate && (
                      <TableCell className="text-sm">
                        {activity.end_date || "Not finished"}
                      </TableCell>
                    )}
                    {visibleColumns.launch_date && (
                      <TableCell className="text-sm">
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
                      <TableCell className="text-sm">
                        {activity.mandays} days
                      </TableCell>
                    )}
                    {visibleColumns.weight && (
                      <TableCell className="text-sm">
                        <span className="flex items-center gap-1">
                          <Gauge
                            className="w-4 h-4"
                            style={{
                              color: activity.weight?.color ?? "#cccccc",
                            }}
                          />
                          {activity.weight?.name ?? ""}
                        </span>
                      </TableCell>
                    )}
                    {visibleColumns.ServiceId && (
                      <TableCell className="text-sm">
                        {activity.service.name}
                      </TableCell>
                    )}
                    {(showActionsColumn ||
                      (showOnly && actor_id == activity.service.id)) && (
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {(canEdit ||
                              (canEditOnly &&
                                actor_id == activity.service.id)) && (
                              <DropdownMenuItem
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleUpdateActivity(activity.id);
                                }}
                                className="text-blue-500 text-sm"
                              >
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                            )}
                            {(canDelete ||
                              (canDeleteOnly &&
                                actor_id == activity.service.id)) && (
                              <DropdownMenuItem
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActivityToDelete(activity);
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
          <p className="text-gray-500 text-center py-4">No activities found.</p>
        )
      )}

      {/* Dialogues modaux */}
      <Dialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog}>
        <DialogContent>
          <DialogTitle>Confirm Deletion</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this activity ? This action cannot
            be undone.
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
                if (activityToDelete) {
                  handleDeleteActivity(activityToDelete);
                  setOpenDeleteDialog(false);
                  setActivityToDelete(null);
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
            The activity was deleted successfully.
          </DialogDescription>
          <DialogFooter>
            <Button onClick={() => setOpenSuccessDialog(false)}>OK</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
