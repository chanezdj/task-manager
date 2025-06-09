"use client";
import {
  usePriorityList,
  usePriorityActions,
} from "@/app/(authenticated)/priority/view-model"; // Changer en priority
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
import PriorityDialog from "./priorityDialog"; // Renommer le fichier en PriorityDialog
import { PriorityType } from "../model";

export default function PriorityList() {
  const { filteredPriorities, loading, error, search, setSearch } =
    usePriorityList(); // Modifier en PriorityList
  const {
    openSuccessDialog,
    setOpenSuccessDialog,
    confirmDeletePriority,
    deletePriority,
    openDeleteDialog,
    setOpenDeleteDialog,
    canDelete,
    canEdit,
    showActionsColumn,
    canCreate,
  } = usePriorityActions(); // Modifier en PriorityActions

  const [visibleColumns, setVisibleColumns] = useState({
    Name: true,
    CreatedAt: true,
    UpdatedAt: true,
  });
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedPriority, setSelectedPriority] = useState<{
    id: number;
    name: string;
  } | null>(null);

  const openCreateDialog = () => {
    setSelectedPriority(null);
    setOpenDialog(true);
  };

  const openEditDialog = (priority: PriorityType) => {
    setSelectedPriority(priority);
    setOpenDialog(true);
  };

  return (
    <div className="p-6 w-full">
      <h1 className="text-2xl font-bold mb-4">Priority</h1>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2 w-full max-w-md">
          <Search className="w-5 h-5 text-gray-500" />
          <Input
            type="text"
            placeholder="Search priority..."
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
            New Priority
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
                {key}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {loading && <p className="text-gray-500 text-center">Loading...</p>}
      {error && <p className="text-red-500 text-center">Error: {error}</p>}

      {!loading && !error && filteredPriorities.length > 0 ? (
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
              {filteredPriorities.map((priority) => (
                <TableRow key={priority.id}>
                  {visibleColumns.Name && (
                    <TableCell>{priority.name}</TableCell>
                  )}
                  {visibleColumns.CreatedAt && (
                    <TableCell>{priority.created_at}</TableCell>
                  )}
                  {visibleColumns.UpdatedAt && (
                    <TableCell>{priority.updated_at}</TableCell>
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
                              onClick={() => openEditDialog(priority)}
                              className="text-blue-500"
                            >
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                          )}
                          {canDelete && (
                            <DropdownMenuItem
                              onClick={() => confirmDeletePriority(priority.id)} // Modifier en confirmDeletePriority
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
          <p className="text-gray-500 text-center">No priorities found.</p>
        )
      )}

      <Dialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog}>
        <DialogContent>
          <DialogTitle>Confirm Deletion</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this priority?
          </DialogDescription>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpenDeleteDialog(false)}
            >
              Cancel
            </Button>
            <Button onClick={deletePriority} variant="destructive">
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={openSuccessDialog} onOpenChange={setOpenSuccessDialog}>
        <DialogContent>
          <DialogTitle>Success</DialogTitle>
          <DialogDescription>
            The priority has been deleted successfully.
          </DialogDescription>
          <DialogFooter>
            <Button onClick={() => setOpenSuccessDialog(false)}>OK</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <PriorityDialog // Changer ici en PriorityDialog
        open={openDialog}
        onOpenChange={setOpenDialog}
        priority={selectedPriority} // Modifier en priority
        onSuccess={() => setOpenDialog(false)}
      />
    </div>
  );
}
