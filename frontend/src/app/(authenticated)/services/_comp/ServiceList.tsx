"use client";

import { useState } from "react";

import { useServiceViewModel } from "@/app/(authenticated)/services/view-model";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/input";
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
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

export default function ServiceList() {
  const {
    services,
    loading,
    error,
    handleUpdateService,
    handleDeleteService,
    handleCreateService,
    filteredServices,
    openDeleteDialog,
    setOpenDeleteDialog,
    openSuccessDialog,
    setOpenSuccessDialog,
    visibleColumns,
    search,
    setSearch,
    canEdit,
    canCreate,
    canDelete,
    showActionsColumn,
  } = useServiceViewModel();

  const [serviceToDelete, setServiceToDelete] = useState<number | null>(null);

  const confirmDeleteService = (id: number) => {
    setServiceToDelete(id);
    setOpenDeleteDialog(true);
  };

  return (
    <div className="p-6 w-full">
      <h1 className="text-2xl font-bold mb-4">Services</h1>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2 w-full max-w-md">
          <Search className="w-5 h-5 text-gray-500" />
          <Input
            type="text"
            placeholder="Search service..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full"
          />
        </div>

        {canCreate && (
          <Button
            onClick={handleCreateService}
            variant="outline"
            className="ml-auto bg-gray-100 text-gray-900 hover:bg-gray-200 border border-gray-300"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Service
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

      {loading && <p className="text-gray-500 text-center">Loading...</p>}
      {error && <p className="text-red-500 text-center">Error: {error}</p>}

      {!loading && !error && filteredServices.length > 0 ? (
        <div className="overflow-x-auto rounded-md border  w-full">
          <Table className="table-auto w-full">
            <TableHeader className="bg-gray-100">
              <TableRow>
                {visibleColumns.ID && (
                  <TableHead className="text-left">ID</TableHead>
                )}
                {visibleColumns.Name && (
                  <TableHead className="text-left">Name</TableHead>
                )}
                {visibleColumns.Users && (
                  <TableHead className="text-left">Users</TableHead>
                )}
                {showActionsColumn && (
                  <TableHead className="text-right">Actions</TableHead>
                )}
                ;
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredServices.map((service) => (
                <TableRow key={service.id}>
                  {visibleColumns.ID && <TableCell>{service.id}</TableCell>}
                  {visibleColumns.Name && <TableCell>{service.name}</TableCell>}
                  {visibleColumns.Users && (
                    <TableCell>
                      {service.users.map((user) => user.email).join(", ")}
                    </TableCell>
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
                              onClick={() => handleUpdateService(service.id)}
                              className="text-blue-500"
                            >
                              <Edit className="w-4 h-4 mr-2" />
                              Update
                            </DropdownMenuItem>
                          )}
                          {canDelete && (
                            <DropdownMenuItem
                              onClick={() => confirmDeleteService(service.id)}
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
          <p className="text-gray-500 text-center">No services found.</p>
        )
      )}

      <Dialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog}>
        <DialogContent>
          <DialogTitle>Confirm Deletion</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this service? This action cannot be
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
                if (serviceToDelete !== null) {
                  handleDeleteService(serviceToDelete);
                }
                setOpenDeleteDialog(false);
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
            The service has been deleted successfully.
          </DialogDescription>
          <DialogFooter>
            <Button onClick={() => setOpenSuccessDialog(false)}>OK</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
