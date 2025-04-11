"use client";

import { Fragment, useState } from "react";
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
  User,
  Users,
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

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
    setVisibleColumns,
  } = useServiceViewModel();

  const [serviceToDelete, setServiceToDelete] = useState<number | null>(null);
  const [expandedServiceId, setExpandedServiceId] = useState<number | null>(
    null
  );

  const confirmDeleteService = (id: number) => {
    setServiceToDelete(id);
    setOpenDeleteDialog(true);
  };

  const toggleUserList = (id: number) => {
    setExpandedServiceId(expandedServiceId === id ? null : id);
  };

  return (
    <div className="p-6 w-full max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Service Management</h1>

        <div className="flex items-center space-x-4">
          {canCreate && (
            <Button
              onClick={handleCreateService}
              className="bg-primary hover:bg-primary/90"
            >
              <Plus className="w-5 h-5 mr-2" />
              New Service
            </Button>
          )}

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
      </div>

      <div className="bg-white rounded-lg shadow-sm border mb-6">
        <div className="p-4 border-b">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search services..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 w-full"
            />
          </div>
        </div>

        {loading && (
          <div className="p-8 text-center">
            <p className="text-gray-500">Loading services...</p>
          </div>
        )}

        {error && (
          <div className="p-8 text-center">
            <p className="text-red-500">Error: {error}</p>
          </div>
        )}

        {!loading && !error && filteredServices.length > 0 ? (
          <Table>
            <TableHeader className="bg-gray-50">
              <TableRow>
                {visibleColumns.ID && (
                  <TableHead className="w-20 text-gray-600">ID</TableHead>
                )}
                {visibleColumns.Name && (
                  <TableHead className="text-gray-600">Service Name</TableHead>
                )}
                {visibleColumns.Users && (
                  <TableHead className="text-gray-600">
                    Assigned Users
                  </TableHead>
                )}
                {showActionsColumn && (
                  <TableHead className="text-right text-gray-600">
                    Actions
                  </TableHead>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredServices.map((service) => (
                <Fragment key={`service-${service.id}`}>
                  <TableRow key={service.id} className="hover:bg-gray-50">
                    {visibleColumns.ID && (
                      <TableCell className="font-medium">
                        {service.id}
                      </TableCell>
                    )}
                    {visibleColumns.Name && (
                      <TableCell className="font-medium">
                        <div className="flex items-center space-x-3">
                          <Badge
                            variant="outline"
                            className="bg-blue-50 text-blue-600"
                          >
                            {service.name}
                          </Badge>
                        </div>
                      </TableCell>
                    )}
                    {visibleColumns.Users && (
                      <TableCell>
                        <div className="flex items-center">
                          {service.users.length > 0 ? (
                            <>
                              <div className="flex -space-x-2">
                                {service.users.slice(0, 3).map((user) => (
                                  <TooltipProvider key={user.id}>
                                    <Tooltip>
                                      <TooltipTrigger>
                                        <Avatar className="h-8 w-8 border-2 border-white">
                                          <AvatarImage src={user.avatar} />
                                          <AvatarFallback>
                                            {user.email.charAt(0).toUpperCase()}
                                          </AvatarFallback>
                                        </Avatar>
                                      </TooltipTrigger>
                                      <TooltipContent>
                                        <p>{user.email}</p>
                                        {user.name && (
                                          <p className="text-sm">{user.name}</p>
                                        )}
                                      </TooltipContent>
                                    </Tooltip>
                                  </TooltipProvider>
                                ))}
                                {service.users.length > 3 && (
                                  <Avatar className="h-8 w-8 border-2 border-white bg-gray-100">
                                    <AvatarFallback className="text-xs">
                                      +{service.users.length - 3}
                                    </AvatarFallback>
                                  </Avatar>
                                )}
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="ml-2 text-gray-500 hover:text-gray-700"
                                onClick={() => toggleUserList(service.id)}
                              >
                                <ChevronDown
                                  className={`w-4 h-4 transition-transform ${
                                    expandedServiceId === service.id
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                />
                              </Button>
                            </>
                          ) : (
                            <span className="text-gray-400">
                              No users assigned
                            </span>
                          )}
                        </div>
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
                                className="cursor-pointer"
                              >
                                <Edit className="w-4 h-4 mr-2 text-blue-500" />
                                Edit
                              </DropdownMenuItem>
                            )}
                            {canDelete && (
                              <DropdownMenuItem
                                onClick={() => confirmDeleteService(service.id)}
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
                  {expandedServiceId === service.id &&
                    service.users.length > 0 && (
                      <TableRow className="bg-gray-50">
                        <TableCell
                          colSpan={Object.keys(visibleColumns).length + 1}
                        >
                          <div className="p-4">
                            <h4 className="font-medium text-sm mb-3 flex items-center">
                              <Users className="w-4 h-4 mr-2 text-gray-500" />
                              Users assigned to {service.name} (
                              {service.users.length})
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                              {service.users.map((user) => (
                                <div
                                  key={user.id}
                                  className="flex items-center space-x-3 p-3 bg-white rounded-lg border"
                                >
                                  <Avatar>
                                    <AvatarImage src={user.avatar} />
                                    <AvatarFallback>
                                      {user.name
                                        ? user.name
                                            .split(" ")
                                            .map((n) => n[0])
                                            .join("")
                                        : user.email.charAt(0).toUpperCase()}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <p className="font-medium text-sm">
                                      {user.name || user.email}
                                    </p>
                                    {user.name && (
                                      <p className="text-xs text-gray-500">
                                        {user.email}
                                      </p>
                                    )}
                                    <p className="text-xs text-gray-500">
                                      {user.role || "Member"}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                </Fragment>
              ))}
            </TableBody>
          </Table>
        ) : (
          !loading &&
          !error && (
            <div className="p-8 text-center">
              <p className="text-gray-500">No services found.</p>
            </div>
          )
        )}
      </div>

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
              Delete Service
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={openSuccessDialog} onOpenChange={setOpenSuccessDialog}>
        <DialogContent>
          <DialogTitle>Success</DialogTitle>
          <DialogDescription>
            The service has been successfully deleted.
          </DialogDescription>
          <DialogFooter>
            <Button onClick={() => setOpenSuccessDialog(false)}>OK</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
