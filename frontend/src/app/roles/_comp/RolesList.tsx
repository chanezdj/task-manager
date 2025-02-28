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

export default function RoleList() {
  const { Roles, loading, error } = useRoleList();
  const { handleUpdateRole, handleDeleteRole } = useRoleActions();
  const [filteredRoles, setFilteredRoles] = useState(Roles);
  const [search, setSearch] = useState("");
  const router = useRouter(); // Déclaration de useRouter pour la redirection

  const [visibleColumns, setVisibleColumns] = useState({
    ID: true,
    Name: true,
    Permissions: true,
  });

  useEffect(() => {
    if (!search) {
      setFilteredRoles(Roles);
    } else {
      const lowercasedSearch = search.toLowerCase();
      setFilteredRoles(
        Roles.filter((role) =>
          role.name.toLowerCase().includes(lowercasedSearch)
        )
      );
    }
  }, [search, Roles]);

  const handleAddNewRole = () => {
    // Rediriger vers la page de création de rôle
    router.push("/roles/create");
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

        {/* Bouton de création de rôle */}
        <Button
          onClick={() => handleAddNewRole()} // Appel de la fonction pour ajouter un nouveau rôle
          variant="outline"
          className="ml-auto bg-gray-100 text-gray-900 hover:bg-gray-200 border border-gray-300"
        >
          <Plus className="w-5 h-5 mr-2" />
          New Role
        </Button>

        {/* Paramètres de colonnes */}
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

      {!loading && !error && filteredRoles.length > 0 ? (
        <div className="overflow-x-auto max-w-6xl mx-auto rounded-md border">
          <Table className="table-auto w-full">
            <TableHeader className="bg-gray-100">
              <TableRow>
                {visibleColumns.ID && (
                  <TableHead className="min-w-[80px] text-left">ID</TableHead>
                )}
                {visibleColumns.Name && (
                  <TableHead className="min-w-[200px] text-left">Name</TableHead>
                )}
                {visibleColumns.Permissions && (
                  <TableHead className="min-w-[250px] text-left">Permissions</TableHead>
                )}
                <TableHead className="min-w-[80px] text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRoles.map((role) => (
                <TableRow key={role.id}>
                  {visibleColumns.ID && (
                    <TableCell className="min-w-[80px]">{role.id}</TableCell>
                  )}
                  {visibleColumns.Name && (
                    <TableCell className="min-w-[200px]">{role.name}</TableCell>
                  )}
                  {visibleColumns.Permissions && (
                    <TableCell className="min-w-[250px]">
                      {role.permissions
                        .map((permission) => permission.name)
                        .join(", ")}
                    </TableCell>
                  )}
                  <TableCell className="min-w-[80px] text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="w-5 h-5 text-gray-600" />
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
                          onClick={() => handleDeleteRole(role.id)}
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
        !loading && !error && (
          <p className="text-gray-500 text-center">No roles found.</p>
        )
      )}
    </div>
  );
}
