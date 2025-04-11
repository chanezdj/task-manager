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
import { Tooltip } from "@/components/ui/tooltip"; // Assurez-vous que Tooltip est correctement importé
import { Badge } from "@/components/ui/badge"; // Assurez-vous que Badge est correctement importé
import { TooltipProvider } from "@radix-ui/react-tooltip";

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
    <TooltipProvider>
      <div className="p-6 w-full">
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
          <div className="overflow-x-auto rounded-md border w-full">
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
                  <TableRow
                    key={role.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    {visibleColumns.ID && (
                      <TableCell className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                        #{role.id}
                      </TableCell>
                    )}
                    {visibleColumns.Name && (
                      <TableCell className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="text-sm font-semibold text-gray-900 dark:text-white">
                            {role.name}
                          </div>
                        </div>
                      </TableCell>
                    )}
                    {visibleColumns.Permissions && (
                      <TableCell className="px-6 py-4">
                        <div className="flex flex-wrap gap-2">
                          {role.permissions.length > 0 ? (
                            role.permissions.map((p) => (
                              <Tooltip
                                key={p.id}
                                content={p.description || p.name}
                              >
                                <Badge
                                  variant="outline"
                                  className="bg-gray-100/50 dark:bg-gray-900/50 text-black dark:text-gray-300 border-gray-700 dark:border-gray-700 px-3 py-1 rounded-full text-xs font-medium"
                                >
                                  {p.name}
                                </Badge>
                              </Tooltip>
                            ))
                          ) : (
                            <span className="text-gray-500 text-sm">
                              No permissions assigned
                            </span>
                          )}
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
                onClick={() => setOpenDeleteDialog(false)}
              >
                Cancel
              </Button>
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
    </TooltipProvider>
  );
}
