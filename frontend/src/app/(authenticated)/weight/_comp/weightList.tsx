"use client";

import {
  useWeightList,
  useWeightActions,
} from "@/app/(authenticated)/weight/view-model";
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
import WeightDialog from "./weightDialog";
import { Weight } from "../model";

export default function WeightList() {
  const { filteredWeights, loading, error, search, setSearch } =
    useWeightList();
  const {
    openSuccessDialog,
    setOpenSuccessDialog,
    confirmDeleteWeight,
    deleteWeight,
    openDeleteDialog,
    setOpenDeleteDialog,
    // canDelete,
    // canEdit,
    showActionsColumn,
    canCreate,
  } = useWeightActions();

  const [visibleColumns, setVisibleColumns] = useState({
    Name: true,
    From: true,
    To: true,
    Color: true,
  });

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedWeight, setSelectedWeight] = useState<Weight | null>(null);

  const openCreateDialog = () => {
    setSelectedWeight(null);
    setOpenDialog(true);
  };

  const openEditDialog = (weight: Weight) => {
    setSelectedWeight(weight);
    setOpenDialog(true);
  };

  return (
    <div className="p-6 w-full">
      <h1 className="text-2xl font-bold mb-4">Weights</h1>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2 w-full max-w-md">
          <Search className="w-5 h-5 text-gray-500" />
          <Input
            type="text"
            placeholder="Search weights..."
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
            New Weight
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

      {!loading && !error && filteredWeights.length > 0 ? (
        <div className="overflow-x-auto rounded-md border w-full">
          <Table className="table-auto w-full">
            <TableHeader className="bg-gray-100">
              <TableRow>
                {visibleColumns.Name && <TableHead>Name</TableHead>}
                {visibleColumns.From && <TableHead>From</TableHead>}
                {visibleColumns.To && <TableHead>To</TableHead>}
                {visibleColumns.Color && <TableHead>Color</TableHead>}
                {showActionsColumn && (
                  <TableHead className="text-right">Actions</TableHead>
                )}
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredWeights.map((weight) => (
                <TableRow key={weight.id}>
                  {visibleColumns.Name && <TableCell>{weight.name}</TableCell>}
                  {visibleColumns.From && <TableCell>{weight.from}</TableCell>}
                  {visibleColumns.To && <TableCell>{weight.to}</TableCell>}
                  {visibleColumns.Color && (
                    <TableCell>
                      <div
                        className="w-6 h-6 rounded-full"
                        style={{ backgroundColor: weight.color }}
                      />
                    </TableCell>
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
                          <DropdownMenuItem
                            onClick={() => openEditDialog(weight)}
                            className="text-blue-500"
                          >
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() => confirmDeleteWeight(weight.id)}
                            className="text-red-500"
                          >
                            <Trash className="w-4 h-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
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
        !error && <p className="text-gray-500 text-center">No weights found.</p>
      )}

      <Dialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog}>
        <DialogContent>
          <DialogTitle>Confirm Deletion</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this weight?
          </DialogDescription>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpenDeleteDialog(false)}
            >
              Cancel
            </Button>
            <Button onClick={deleteWeight} variant="destructive">
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={openSuccessDialog} onOpenChange={setOpenSuccessDialog}>
        <DialogContent>
          <DialogTitle>Success</DialogTitle>
          <DialogDescription>
            The weight has been deleted successfully.
          </DialogDescription>
          <DialogFooter>
            <Button onClick={() => setOpenSuccessDialog(false)}>OK</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <WeightDialog
        open={openDialog}
        onOpenChange={setOpenDialog}
        weight={selectedWeight}
        onSuccess={() => setOpenDialog(false)}
      />
    </div>
  );
}
