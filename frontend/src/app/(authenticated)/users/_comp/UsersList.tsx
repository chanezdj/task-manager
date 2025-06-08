"use client";

import { useUserAction } from "@/app/(authenticated)/users/view-model";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/input";
import {
  MoreVertical,
  Search,
  ChevronDown,
  Edit,
  Trash,
  LoaderIcon,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuItem,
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
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import PaginationComponent from "@/components/Pagination";
import SelectComponent from "@/components/Selectcomponents";

export default function UsersTable() {
  const {
    filteredUsers,
    search,
    setSearch,
    loading,
    error,
    visibleColumns,
    setVisibleColumns,
    handleUpdateUser,
    handleDeleteUser,
    userToDelete,
    canDeleteOnly,
    canEditOnly,
    actor_id,
    actor,
    showOnly,
    setUserToDelete,
    setOpenSuccessDialog,
    openSuccessDialog,

    openDeleteDialog,
    setOpenDeleteDialog,
    canDelete,
    canEdit,
    canView,
    showActionsColumn,
    handleViewUser,
    currentPage,
    setserviceSelected,
    selectedService,
    allServices,
    perPage,
    totalPages,
    setPerPage,
    setCurrentPage,
    nextPage,
    prevPage,
  } = useUserAction();

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold mb-4">Users List</h1>
        <Input
          type="number"
          min={1}
          value={perPage}
          onChange={(e) => setPerPage(Number(e.target.value))}
          className="w-24"
          placeholder="Per page"
        />
      </div>

      {/* Search bar + Column management */}
      {/* Search bar + Column management */}
      <div className="flex items-center justify-between mb-4">
        {/* Search bar */}
        <div className="flex items-center space-x-2">
          <Search className="w-5 h-5 text-gray-500" />
          <Input
            type="text"
            placeholder="Search user..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-md"
          />
        </div>

        {/* Select + Columns button */}
        <div className="flex items-center space-x-2">
          {canView && (
            <SelectComponent
              options={allServices.map((service) => ({
                value: service.id,
                label: service.name,
              }))}
              value={selectedService || null}
              onChange={(value) => {
                if (typeof value === "number" || value === null) {
                  setserviceSelected(value);
                }
              }}
              placeholder="Select service"
              //isSearchable
              className="h-10 text-sm"
            />
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-11 px-3 text-sm">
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
      </div>

      <div className="flex justify-center items-center">
        {loading && <LoaderIcon className="w-6 h-6 animate-spin" />}
        {error && <p className="text-red-500 text-center">Error: {error}</p>}
      </div>
      {!loading && !error && filteredUsers.length > 0 ? (
        <>
          <div className="rounded-md border">
            <Table>
              <TableHeader className="bg-gray-100">
                <TableRow>
                  {visibleColumns.registration_number && (
                    <TableHead className="font-bold text-gray-600">
                      ID
                    </TableHead>
                  )}
                  {visibleColumns.firstname && (
                    <TableHead className="font-bold text-gray-600">
                      First Name
                    </TableHead>
                  )}
                  {visibleColumns.lastname && (
                    <TableHead className="font-bold text-gray-600">
                      Last Name
                    </TableHead>
                  )}
                  {visibleColumns.email && (
                    <TableHead className="font-bold text-gray-600">
                      Email
                    </TableHead>
                  )}
                  {visibleColumns.position && (
                    <TableHead className="font-bold text-gray-600">
                      Position
                    </TableHead>
                  )}
                  {visibleColumns.service && (
                    <TableHead className="font-bold text-gray-600">
                      Service
                    </TableHead>
                  )}
                  {visibleColumns.roles && (
                    <TableHead className="font-bold text-gray-600">
                      Roles
                    </TableHead>
                  )}
                  {(showActionsColumn || showOnly) && (
                    <TableHead className="text-right font-bold text-gray-600">
                      Actions
                    </TableHead>
                  )}
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow
                    key={user.id}
                    onClick={() => handleViewUser(user.id.toString())}
                    className="cursor-pointer hover:bg-gray-100"
                  >
                    {visibleColumns.registration_number && (
                      <TableCell>{user.registration_number}</TableCell>
                    )}
                    {visibleColumns.firstname && (
                      <TableCell>{user.firstname}</TableCell>
                    )}
                    {visibleColumns.lastname && (
                      <TableCell>{user.lastname}</TableCell>
                    )}
                    {visibleColumns.email && (
                      <TableCell>{user.email}</TableCell>
                    )}
                    {visibleColumns.position && (
                      <TableCell>{user.position}</TableCell>
                    )}
                    {visibleColumns.service && (
                      <TableCell>
                        {user.service?.name ?? "Unassigned"}
                      </TableCell>
                    )}
                    {visibleColumns.roles && (
                      <TableCell>
                        {user?.roles?.map((role) => role.name).join(", ")}
                      </TableCell>
                    )}
                    {(showActionsColumn ||
                      (showOnly &&
                        actor_id == user?.service?.id &&
                        actor != user.id)) && (
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost">
                              <MoreVertical className="w-5 h-5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {(canEdit ||
                              (canEditOnly &&
                                actor_id == user?.service?.id)) && (
                              <DropdownMenuItem
                                onClick={(e) => {
                                  e.stopPropagation(); // Empêche la propagation du clic
                                  handleUpdateUser(user.id.toString());
                                }}
                                className="text-blue-500"
                              >
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                            )}
                            {(canDelete ||
                              (canDeleteOnly &&
                                actor_id == user?.service?.id)) && (
                              <DropdownMenuItem
                                onClick={(e) => {
                                  e.stopPropagation(); // Empêche la propagation du clic
                                  setUserToDelete(user);
                                  setOpenDeleteDialog(true);
                                }}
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
          <PaginationComponent
            currentPage={currentPage}
            totalPages={totalPages}
            prevPage={prevPage}
            nextPage={nextPage}
            setCurrentPage={setCurrentPage}
          />
        </>
      ) : (
        !loading && !error && <p className="text-gray-500">No users found.</p>
      )}
      {/* Boîte de dialogue de suppression */}
      <Dialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog}>
        <DialogContent>
          <DialogTitle>Confirm Deletion</DialogTitle>
          {userToDelete && (
            <p>
              Are you sure you want to delete {userToDelete.firstname}{" "}
              {userToDelete.lastname}?
            </p>
          )}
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
                if (userToDelete) {
                  handleDeleteUser(userToDelete.id.toString());
                  setOpenDeleteDialog(false); // Fermer la boîte de dialogue après suppression
                  setUserToDelete(null); // Réinitialiser l'utilisateur à supprimer
                }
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
            The user has been deleted successfully.
          </DialogDescription>
          <DialogFooter>
            <Button onClick={() => setOpenSuccessDialog(false)}>OK</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
