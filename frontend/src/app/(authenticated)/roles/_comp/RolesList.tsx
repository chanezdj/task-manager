"use client";

import {
  useRoleActions,
  useRoleList,
} from "@/app/(authenticated)/roles/view-model";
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
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

export default function RoleList() {
  const {
    filteredRoles,
    loading,
    error,
    search,
    setSearch,
    setRoles,
    deletedRole,
  } = useRoleList();
  const {
    handleUpdateRole,
    handleCreateRole,
    confirmDeleteRole,
    deleteRole,
    openDeleteDialog,
    setOpenDeleteDialog,
    openSuccessDialog,
    setOpenSuccessDialog,
  } = useRoleActions();

  const [visibleColumns, setVisibleColumns] = useState({
    ID: true,
    Name: true,
    Permissions: true,
  });

  return (
    <div className="p-6  w-full">
      <h1 className="text-2xl font-bold mb-4">Roles</h1>

      {/* Recherche & Ajout */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2 w-full max-w-md">
          <Search className="w-5 h-5 text-gray-500" />
          <Input
            type="text"
            placeholder="Search role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full"
          />
        </div>

        <Button
          onClick={handleCreateRole}
          variant="outline"
           className="ml-auto bg-gray-100 text-gray-900 hover:bg-gray-200 border border-gray-300"
        >
          <Plus className="w-5 h-5 mr-2" />
          New Role
        </Button>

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

      {/* Table des rôles */}
      {loading && <p className="text-gray-500 text-center">Loading...</p>}
      {error && <p className="text-red-500 text-center">Error: {error}</p>}

      {!loading && !error && filteredRoles.length > 0 ? (
        <div className="overflow-x-auto rounded-md border  w-full">
          <Table className="table-auto w-full">
            <TableHeader className="bg-gray-100">
              <TableRow>
                {visibleColumns.ID && <TableHead>ID</TableHead>}
                {visibleColumns.Name && <TableHead>Name</TableHead>}
                {visibleColumns.Permissions && (
                  <TableHead>Permissions</TableHead>
                )}
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRoles.map((role) => (
                <TableRow key={role.id}>
                  {visibleColumns.ID && <TableCell>{role.id}</TableCell>}
                  {visibleColumns.Name && <TableCell>{role.name}</TableCell>}
                  {visibleColumns.Permissions && (
                  <TableCell>
                  {/* Pour chaque permission, afficher côte à côte dans des rectangles blancs */}
                  <div className="flex flex-wrap gap-2">
                    {role.permissions.map((p) => (
                      <div
                        key={p.id}
                        className="bg-gray-100 p-2 rounded-md shadow-md"
                      >
                        {p.name}
                      </div>
                    ))}
                  </div>
                </TableCell>
                
                  )}
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => handleUpdateRole(role.id)}
                          className="text-blue-500"
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          Update
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => confirmDeleteRole(role.id)}
                           className="text-red-500"
                        >
                          <Trash className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        !loading &&
        !error && <p className="text-gray-500 text-center">No roles found.</p>
      )}

      {/* Dialogs */}
      <Dialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog}>
        <DialogContent>
          <DialogTitle>Confirm Deletion</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this role?
          </DialogDescription>
          <DialogFooter>
            <Button
             variant="outline"
              onClick={() => setOpenDeleteDialog(false)}>Cancel</Button>
            <Button onClick={deleteRole} variant="destructive">
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={openSuccessDialog} onOpenChange={setOpenSuccessDialog}>
        <DialogContent>
          <DialogTitle>Success</DialogTitle>
          <DialogDescription>
            The user {deletedRole?.name} has been deleted successfully.
          </DialogDescription>
          <DialogFooter>
            <Button onClick={() => setOpenSuccessDialog(false)}>OK</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
