"use client"; // Assurez-vous que c'est bien exécuté côté client 

import { useEffect, useState } from "react";
import { useRoleActions, useRoleList } from "@/app/roles/view-model";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/input";
import { MoreVertical, Search, ChevronDown, Edit, Trash, Plus } from "lucide-react";
import { useRouter } from "next/navigation"; // Utilisation de useRouter pour la redirection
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
  DialogFooter
} from "@/components/ui/dialog";

export default function RoleList() {
  const { Roles, loading, error } = useRoleList();
  const { handleUpdateRole,handleDeleteRole,handleCreateRole} = useRoleActions();
  const [filteredRoles, setFilteredRoles] = useState(Roles);
  const [search, setSearch] = useState("");
  const router = useRouter(); // Déclaration de useRouter pour la redirection
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
  const [visibleColumns, setVisibleColumns] = useState({
    ID: true,
    Name: true,
    Permissions: true,
  });

  const [deleteRoleId, setDeleteRoleId] = useState(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  useEffect(() => {
    if (!search) {
      setFilteredRoles(Roles ?? []);
    } else {
      const lowercasedSearch = search.toLowerCase();
      setFilteredRoles(
        (Roles ?? []).filter((role) =>
          role.name.toLowerCase().includes(lowercasedSearch)
        )
      );
    }
  }, [search, Roles]); 

  const confirmDeleteRole = (roleId) => {
    setDeleteRoleId(roleId);
    setOpenDeleteDialog(true);
  };
  
  const deleteRole = async () => {
    if (deleteRoleId) {
     handleDeleteRole(deleteRoleId); // 🔥 Supprime le rôle dans la BD
      setFilteredRoles((prevRoles) => prevRoles.filter(role => role.id !== deleteRoleId));
      setOpenSuccessDialog(true);
      setOpenDeleteDialog(false);
      setDeleteRoleId(null);
    }
  };
  
  

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Roles</h1>

      {/* Nouveau rôle */}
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

        <Button onClick={handleCreateRole} variant="outline" className="ml-auto bg-gray-100 text-gray-900 hover:bg-gray-200 border border-gray-300">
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
                {key.charAt(0).toUpperCase() + key.slice(1).replace("_", " ")}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {loading && <p className="text-gray-500 text-center">Loading...</p>}
      {error && <p className="text-red-500 text-center">Error: {error}</p>}

      {!loading && !error && filteredRoles.length > 0 ? (
        <div className="overflow-x-auto max-w-6xl mx-auto rounded-md border">
          <Table className="table-auto w-full">
            <TableHeader className="bg-gray-100">
              <TableRow>
                {visibleColumns.ID && <TableHead className="min-w-[80px] text-left">ID</TableHead>}
                {visibleColumns.Name && <TableHead className="min-w-[200px] text-left">Name</TableHead>}
                {visibleColumns.Permissions && <TableHead className="min-w-[250px] text-left">Permissions</TableHead>}
                <TableHead className="min-w-[80px] text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRoles.map((role) => (
                <TableRow key={role.id}>
                  {visibleColumns.ID && <TableCell>{role.id}</TableCell>}
                  {visibleColumns.Name && <TableCell>{role.name}</TableCell>}
                  {visibleColumns.Permissions && <TableCell>{role.permissions.map((p) => p.name).join(", ")}</TableCell>}
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="w-5 h-5 text-gray-600" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleUpdateRole(role.id)} className="text-blue-500">
                          <Edit className="w-4 h-4 mr-2" />
                          Update
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => confirmDeleteRole(role.id)} className="text-red-500">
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
        !loading && !error && <p className="text-gray-500 text-center">No roles found.</p>
      )}

      <Dialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog}>
        <DialogContent>
          <DialogTitle>Confirm Deletion</DialogTitle>
          <DialogDescription>Are you sure you want to delete this role?</DialogDescription>
          <DialogFooter>
            <Button onClick={() => setOpenDeleteDialog(false)} variant="outline">Cancel</Button>
            <Button onClick={deleteRole} variant="destructive">Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={openSuccessDialog} onOpenChange={setOpenSuccessDialog}>
<DialogContent>
  <DialogTitle>Success</DialogTitle>
  <DialogDescription>The role has been deleted successfully.</DialogDescription>
  <DialogFooter>
    <Button onClick={() => setOpenSuccessDialog(false)}>OK</Button>
  </DialogFooter>
</DialogContent>
</Dialog>

    </div>

   


    
  );
}

