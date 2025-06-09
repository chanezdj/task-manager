"use client";
import {
  useStatusList,
  useStatusActions,
} from "@/app/(authenticated)/status/view-model"; // Change to status
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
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
import StatusDialog from "./StatusDialog";
import { StatusType } from "../model";

export default function StatusList() {
  const { filteredStatuses, loading, error, search, setSearch } =
    useStatusList();
  const {
    openSuccessDialog,
    setOpenSuccessDialog,
    confirmDeleteStatus,
    deleteStatus,
    openDeleteDialog,
    setOpenDeleteDialog,
    canDelete,
    canEdit,
    showActionsColumn,
    canCreate,
  } = useStatusActions();

  const [visibleColumns, setVisibleColumns] = useState({
    Name: true,
    color: true,
    CreatedAt: true,
    UpdatedAt: true,
  });
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<{
    id: number;
    name: string;
    color: string;
  } | null>(null);

  const openCreateDialog = () => {
    setSelectedStatus(null);
    setOpenDialog(true);
  };

  const openEditDialog = (status: StatusType) => {
    setSelectedStatus(status);
    setOpenDialog(true);
  };

  return (
    <div className="p-6 w-full">
      <h1 className="text-2xl font-bold mb-4">Status</h1>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2 w-full max-w-md">
          <Search className="w-5 h-5 text-gray-500" />
          <Input
            type="text"
            placeholder="Search status..."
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
            New Status
          </Button>
        )}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="ml-4">
              Columns <ChevronDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {(
              Object.keys(visibleColumns) as (keyof typeof visibleColumns)[]
            ).map((key) => (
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

      {!loading && !error && filteredStatuses && filteredStatuses.length > 0 ? (
        <div className="overflow-x-auto rounded-md border w-full">
          <Table className="table-auto w-full">
            <TableHeader className="bg-gray-100">
              <TableRow>
                {visibleColumns.Name && <TableHead>Name</TableHead>}
                {visibleColumns.color && <TableHead>Color</TableHead>}
                {visibleColumns.CreatedAt && <TableHead>Created At</TableHead>}
                {visibleColumns.UpdatedAt && <TableHead>Updated At</TableHead>}
                {showActionsColumn && (
                  <TableHead className="text-right">Actions</TableHead>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStatuses?.map((status) => (
                <TableRow key={status.id}>
                  {visibleColumns.Name && <TableCell>{status.name}</TableCell>}
                  {visibleColumns.color && (
                    <TableCell>
                      <div
                        className="w-6 h-6 rounded-full"
                        style={{ backgroundColor: status.color }}
                      />
                    </TableCell>
                  )}
                  {visibleColumns.CreatedAt && (
                    <TableCell>{status.created_at}</TableCell>
                  )}
                  {visibleColumns.UpdatedAt && (
                    <TableCell>{status.updated_at}</TableCell>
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
                              onClick={() => openEditDialog(status)}
                              className="text-blue-500"
                            >
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                          )}
                          {canDelete && (
                            <DropdownMenuItem
                              onClick={() => confirmDeleteStatus(status.id)}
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
          <p className="text-gray-500 text-center">No statuses found.</p>
        )
      )}

      <Dialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog}>
        <DialogContent>
          <DialogTitle>Confirm Deletion</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this status?
          </DialogDescription>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpenDeleteDialog(false)}
            >
              Cancel
            </Button>
            <Button onClick={deleteStatus} variant="destructive">
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={openSuccessDialog} onOpenChange={setOpenSuccessDialog}>
        <DialogContent>
          <DialogTitle>Success</DialogTitle>
          <DialogDescription>
            The status has been deleted successfully.
          </DialogDescription>
          <DialogFooter>
            <Button onClick={() => setOpenSuccessDialog(false)}>OK</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <StatusDialog
        open={openDialog}
        onOpenChange={setOpenDialog}
        status={selectedStatus}
        onSuccess={() => setOpenDialog(false)}
      />
    </div>
  );
}
