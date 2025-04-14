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
  Key,
  Shield,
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
import { Badge } from "@/components/ui/badge";

export default function RoleList() {
  const { filteredRoles, loading, error, search, setSearch, deletedRole } =
    useRoleList();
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
    <div className="p-6 w-full  mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Shield className="w-8 h-8 text-primary" />
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
            Role Management
          </h1>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search roles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 w-full"
            />
          </div>

          <Button
            onClick={handleCreateRole}
             variant="outline"
            className="ml-auto bg-black text-white hover:bg-gray-200 border border-gray-300"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Role
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                Columns <ChevronDown className="ml-2" />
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
      </div>

      {loading && (
        <div className="p-8 text-center">
          <p className="text-gray-500">Loading roles...</p>
        </div>
      )}

      {error && (
        <div className="p-8 text-center">
          <p className="text-red-500">Error: {error}</p>
        </div>
      )}

      {!loading && !error && filteredRoles.length > 0 ? (
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border dark:border-gray-700 overflow-hidden">
           <Table className="table-auto w-full">
            <TableHeader className="bg-gray-50 dark:bg-gray-800">
              <TableRow>
                {visibleColumns.ID && (
                  <TableHead className="w-20">ID</TableHead>
                )}
                {visibleColumns.Name && <TableHead>Role Name</TableHead>}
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
                  className="hover:bg-gray-50 dark:hover:bg-gray-800/50"
                >
                  {visibleColumns.ID && (
                    <TableCell className="font-medium">
                      <Badge
                        variant="outline"
                        className="bg-gray-100 dark:bg-gray-800"
                      >
                        #{role.id}
                      </Badge>
                    </TableCell>
                  )}
                  {visibleColumns.Name && (
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <Key className="w-5 h-5 text-gray-500" />
                        <span className="font-medium">{role.name}</span>
                      </div>
                    </TableCell>
                  )}
                  {visibleColumns.Permissions && (
                    <TableCell>
                      {role.permissions.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {role.permissions.map((p) => (
                            <Badge
                              key={p.id}
                              variant="outline"
                              className="bg-gray-50/50 dark:bg-gray-900/30 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 px-3 py-1 rounded-full text-xs font-medium"
                            >
                              {p.name}
                            </Badge>
                          ))}
                        </div>
                      ) : (
                        <span className="text-gray-400 text-sm">
                          No permissions assigned
                        </span>
                      )}
                    </TableCell>
                  )}
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="w-5 h-5" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => handleUpdateRole(role.id)}
                          className="cursor-pointer text-blue-500"
                        >
                          <Edit className="w-4 h-4 mr-2 " />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => confirmDeleteRole(role.id)}
                          className="cursor-pointer text-red-500"
                        >
                          <Trash className="w-4 h-4 mr-2 " />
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
        !error && (
          <div className="p-8 text-center bg-white dark:bg-gray-900 rounded-lg border dark:border-gray-700">
            <p className="text-gray-500">No roles found.</p>
          </div>
        )
      )}

      <Dialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog}>
        <DialogContent>
          <DialogTitle>Confirm Deletion</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete the role "{deletedRole?.name}"? This
            action cannot be undone.
          </DialogDescription>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpenDeleteDialog(false)}
            >
              Cancel
            </Button>
            <Button variant="destructive" onClick={deleteRole}>
              Delete Role
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={openSuccessDialog} onOpenChange={setOpenSuccessDialog}>
        <DialogContent>
          <DialogTitle>Success</DialogTitle>
          <DialogDescription>
            The role "{deletedRole?.name}" has been successfully deleted.
          </DialogDescription>
          <DialogFooter>
            <Button onClick={() => setOpenSuccessDialog(false)}>OK</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
