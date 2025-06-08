"use client";
import {
  useTypeActivityList,
  useTypeActivityActions,
} from "@/app/(authenticated)/typeActivities/view-model";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/input";
import { SetStateAction, useState } from "react";
import {
  MoreVertical,
  Search,
  ChevronDown,
  Edit,
  Trash,
  Plus,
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
import TypeActivityDialog from "./TypeActivityDialog";

export default function TypeActivityList() {
  const { filteredTypeActivities, loading, error, search, setSearch } =
    useTypeActivityList();
  const {
    openSuccessDialog,
    setOpenSuccessDialog,
    confirmDeleteTypeActivity,
    deleteTypeActivity,
    openDeleteDialog,
    setOpenDeleteDialog,
    canDelete,
    canEdit,
    showActionsColumn,
    canCreate,
  } = useTypeActivityActions();

  type ColumnKey = "Name" | "CreatedAt" | "UpdatedAt";
  const [visibleColumns, setVisibleColumns] = useState<
    Record<ColumnKey, boolean>
  >({
    Name: true,
    CreatedAt: true,
    UpdatedAt: true,
  });

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedTypeActivity, setSelectedTypeActivity] = useState<{
    id: number;
    name: string;
  } | null>(null);

  const openCreateDialog = () => {
    setSelectedTypeActivity(null);
    setOpenDialog(true);
  };

  const openEditDialog = (
    activity: SetStateAction<{ id: number; name: string } | null>
  ) => {
    setSelectedTypeActivity(activity);
    setOpenDialog(true);
  };

  return (
    <div className="p-6 w-full">
      <h1 className="text-2xl font-bold mb-4">Type Activities</h1>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2 w-full max-w-md">
          <Search className="w-5 h-5 text-gray-500" />
          <Input
            type="text"
            placeholder="Search type activity..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full"
          />
        </div>
        {canCreate && (
          <Button
            onClick={openCreateDialog}
            variant="outline"
            className="ml-auto bg-black text-white hover:bg-gray-200 border border-gray-300"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Type Activity
          </Button>
        )}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="ml-4">
              Columns <ChevronDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {(Object.keys(visibleColumns) as ColumnKey[]).map((key) => (
              <DropdownMenuCheckboxItem
                key={key}
                checked={visibleColumns[key]}
                onCheckedChange={() =>
                  setVisibleColumns((prev) => ({
                    ...prev,
                    [key]: !prev[key],
                  }))
                }
              >
                {key}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {loading && <p className="text-gray-500 text-center">Loading...</p>}
      {error && <p className="text-red-500 text-center">Error: {error}</p>}

      {!loading && !error && filteredTypeActivities.length > 0 ? (
        <div className="overflow-x-auto rounded-md border w-full">
          <Table className="table-auto w-full">
            <TableHeader className="bg-gray-100">
              <TableRow>
                {visibleColumns.Name && <TableHead>Name</TableHead>}
                {visibleColumns.CreatedAt && <TableHead>Created At</TableHead>}
                {visibleColumns.UpdatedAt && <TableHead>Updated At</TableHead>}
                {showActionsColumn && (
                  <TableHead className="text-right">Actions</TableHead>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTypeActivities.map((activity) => (
                <TableRow key={activity.id}>
                  {visibleColumns.Name && (
                    <TableCell>{activity.name}</TableCell>
                  )}
                  {visibleColumns.CreatedAt && (
                    <TableCell>{activity.created_at}</TableCell>
                  )}
                  {visibleColumns.UpdatedAt && (
                    <TableCell>{activity.updated_at}</TableCell>
                  )}
                  {showActionsColumn && (
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {canEdit && (
                            <DropdownMenuItem
                              onClick={() => openEditDialog(activity)}
                              className="text-blue-500"
                            >
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                          )}
                          {canDelete && (
                            <DropdownMenuItem
                              onClick={() =>
                                confirmDeleteTypeActivity(activity.id as number)
                              }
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
        !loading &&
        !error && (
          <p className="text-gray-500 text-center">No type activities found.</p>
        )
      )}

      <Dialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog}>
        <DialogContent>
          <DialogTitle>Confirm Deletion</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this type activity?
          </DialogDescription>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpenDeleteDialog(false)}
            >
              Cancel
            </Button>
            <Button onClick={deleteTypeActivity} variant="destructive">
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={openSuccessDialog} onOpenChange={setOpenSuccessDialog}>
        <DialogContent>
          <DialogTitle>Success</DialogTitle>
          <DialogDescription>
            The service has been deleted successfully.
          </DialogDescription>
          <DialogFooter>
            <Button onClick={() => setOpenSuccessDialog(false)}>OK</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <TypeActivityDialog
        open={openDialog}
        onOpenChange={setOpenDialog}
        typeActivity={selectedTypeActivity}
        onSuccess={() => setOpenDialog(false)}
      />
    </div>
  );
}
