"use client";

import {
  useRoleActions,
  useRoleList,
} from "@/app/(authenticated)/roles/view-model";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/input";
import { TooltipProvider } from "@/components/ui/tooltip";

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
  ChevronRight,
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
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import { Permissions } from "../model";

export default function RoleList() {
  const {
    filteredRoles,
    loading,
    error,
    search,
    setSearch,
    deletedRole,
    setDeletedRole,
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
    canDelete,
    canEdit,
    showActionsColumn,
    canCreate,
  } = useRoleActions();

  const [visibleColumns, setVisibleColumns] = useState({
    ID: true,
    Name: true,
    Permissions: true,
  });

  const [expandedRoles, setExpandedRoles] = useState<Record<number, boolean>>(
    {}
  );

  const toggleRoleExpansion = (roleId: number) => {
    setExpandedRoles((prev) => ({
      ...prev,
      [roleId]: !prev[roleId],
    }));
  };

  // Fonction pour grouper les permissions par catégorie
  const groupPermissionsByCategory = (
    permissions: Permissions[]
  ): Record<string, Permissions[]> => {
    return permissions.reduce(
      (acc: Record<string, Permissions[]>, permission) => {
        const category = permission.display_name || "Other";
        if (!acc[category]) {
          acc[category] = [];
        }
        acc[category].push(permission);
        return acc;
      },
      {}
    );
  };

  // Fonction pour afficher les permissions de manière compacte
  const renderCompactPermissions = (permissions: Permissions[]) => {
    const firstThree = permissions.slice(0, 3);
    const remainingCount = permissions.length - 3;

    return (
      <div className="flex items-center gap-2">
        <div className="flex flex-wrap gap-2">
          {firstThree.map((p) => (
            <Tooltip key={p.id}>
              <TooltipTrigger asChild>
                <Badge
                  variant="outline"
                  className="bg-gray-100 text-black hover:bg-gray-200 dark:bg-primary/20 dark:text-primary-foreground px-3 py-1 rounded-full  transition-colors border-black"
                >
                  {p.name.replace(/-/g, " ")}
                </Badge>
              </TooltipTrigger>
              <TooltipContent className="absolute  inline-block idden group-hover:block z-50 w-48 p-2 mt-2 -ml-2 text-xs text-white bg-gray-800 rounded shadow-lg">
                <p className="">{p.description}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
        {remainingCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="text-xs text-muted-foreground hover:text-primary"
            onClick={(e) => {
              e.stopPropagation();
              // Gérer l'expansion ici si nécessaire
            }}
          >
            +{remainingCount} more
          </Button>
        )}
      </div>
    );
  };

  // Fonction pour afficher toutes les permissions organisées
  const renderExpandedPermissions = (permissions: Permissions[]) => {
    const groupedPermissions = groupPermissionsByCategory(permissions);

    return (
      <div className="space-y-4 mt-3 pl-3 border-l-2 border-primary/20">
        {Object.entries(groupedPermissions).map(([category, perms]) => (
          <div key={category} className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary/50" />
              <p className="text-xs font-semibold text-primary uppercase tracking-wider">
                {category}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 ml-4">
              {perms.map((p) => (
                <Tooltip key={p.id}>
                  <TooltipTrigger asChild>
                    <Badge
                      variant="outline"
                      className="bg-primary/10 text-primary hover:bg-primary/20 dark:bg-primary/20 dark:text-primary-foreground px-3 py-1 rounded-full transition-colors border-red"
                    >
                      {p.name.replace(/-/g, " ")}
                    </Badge>
                  </TooltipTrigger>
                  <TooltipContent className="absolute  inline-block idden group-hover:block z-50 w-48 p-2 mt-2 -ml-2 text-xs text-white bg-gray-800 rounded shadow-lg">
                    <p className="">{p.description}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <TooltipProvider>
      <div className="p-6 w-full mx-auto">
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
            {canCreate && (
              <Button onClick={handleCreateRole} className="ml-auto">
                <Plus className="w-5 h-5 mr-2" />
                New Role
              </Button>
            )}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Columns <ChevronDown className="ml-2" />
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
                  {showActionsColumn && (
                    <TableHead className="text-right">Actions</TableHead>
                  )}
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRoles.map((role) => {
                  const isExpanded = expandedRoles[role.id];

                  return (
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
                            <Key className="w-5 h-5 text-primary" />
                            <span className="font-medium">{role.name}</span>
                          </div>
                        </TableCell>
                      )}
                      {visibleColumns.Permissions && (
                        <TableCell>
                          {role.permissions.length > 0 ? (
                            <Collapsible
                              open={isExpanded}
                              onOpenChange={() => toggleRoleExpansion(role.id)}
                            >
                              <div className="flex flex-col">
                                {renderCompactPermissions(role.permissions)}

                                <CollapsibleContent>
                                  {renderExpandedPermissions(role.permissions)}
                                </CollapsibleContent>

                                {role.permissions.length > 3 && (
                                  <CollapsibleTrigger asChild>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="w-fit mt-2 text-xs text-muted-foreground hover:text-primary"
                                    >
                                      {isExpanded ? (
                                        <>
                                          <ChevronDown className="w-3 h-3 mr-1" />
                                          Show less
                                        </>
                                      ) : (
                                        <>
                                          <ChevronRight className="w-3 h-3 mr-1" />
                                          Show all ({role.permissions.length})
                                        </>
                                      )}
                                    </Button>
                                  </CollapsibleTrigger>
                                )}
                              </div>
                            </Collapsible>
                          ) : (
                            <span className="text-muted-foreground text-sm">
                              No permissions assigned
                            </span>
                          )}
                        </TableCell>
                      )}
                      {showActionsColumn && (
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreVertical className="w-5 h-5" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              {canEdit && (
                                <DropdownMenuItem
                                  onClick={() => handleUpdateRole(role.id)}
                                  className="cursor-pointer"
                                >
                                  <Edit className="w-4 h-4 mr-2 text-blue-500" />
                                  Edit
                                </DropdownMenuItem>
                              )}
                              {canDelete && (
                                <DropdownMenuItem
                                  onClick={() => {
                                    setDeletedRole(role);
                                    confirmDeleteRole(role.id);
                                  }}
                                  className="cursor-pointer"
                                >
                                  <Trash className="w-4 h-4 mr-2 text-red-500" />
                                  Delete
                                </DropdownMenuItem>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      )}
                    </TableRow>
                  );
                })}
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
              Are you sure you want to delete the role {deletedRole?.name}? This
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
              The role {deletedRole?.name} has been successfully deleted.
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
