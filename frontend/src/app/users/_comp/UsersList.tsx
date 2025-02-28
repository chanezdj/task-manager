"use client";

import { useEffect, useState } from "react";
import { listUsersAction, updateUserAction, deleteUserAction } from "@/actions/users"; // Add updateUserAction and deleteUserAction
import { User } from "@/app/users/model";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/input";
import { MoreVertical, Search, ChevronDown, Edit, Trash } from "lucide-react";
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
import { useRouter } from 'next/navigation'; // Import the useRouter hook for navigation

export default function UsersTable() {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Column visibility state
  const [visibleColumns, setVisibleColumns] = useState({
    registration_number: true,
    firstname: true,
    lastname: true,
    email: true,
    position: true,
    service: true,
    roles: true,
  });

  const router = useRouter(); // For navigation

  // Fetching users
  useEffect(() => {
    async function fetchUsers() {
      setLoading(true);
      const result = await listUsersAction();

      if (result.success && Array.isArray(result.data.data)) {
        setUsers(result.data.data);
        setFilteredUsers(result.data.data);
      } else {
        setError(result.error || "Invalid data received.");
      }

      setLoading(false);
    }
    fetchUsers();
  }, []);

  // Filter users based on search
  useEffect(() => {
    if (!search) {
      setFilteredUsers(users);
    } else {
      const lowercasedSearch = search.toLowerCase();
      setFilteredUsers(
        users.filter(
          (user) =>
            user.firstname.toLowerCase().includes(lowercasedSearch) ||
            user.lastname.toLowerCase().includes(lowercasedSearch) ||
            user.email.toLowerCase().includes(lowercasedSearch) ||
            user.registration_number.toLowerCase().includes(lowercasedSearch)
        )
      );
    }
  }, [search, users]);

  const handleUpdateUser = (userId: string) => {
    // Redirecting to the edit page
    router.push(`/users/update/${userId}`);
  };

  const handleDeleteUser = async (userId: string) => {
    // Confirming delete action
    if (window.confirm("Are you sure you want to delete this user?")) {
      setLoading(true);
      const result = await deleteUserAction(userId);

      if (result.success) {
        setUsers(users.filter((user) => user.id !== userId));
        setFilteredUsers(filteredUsers.filter((user) => user.id !== userId));
        alert("User deleted successfully.");
      } else {
        setError(result.error || "An error occurred while deleting the user.");
      }
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Users List</h1>

      {/* Search bar + Column management */}
      <div className="flex items-center justify-between mb-4">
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

        {/* Column settings button */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="ml-auto">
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

      {loading && <p className="text-gray-500">Loading...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}

      {!loading && !error && filteredUsers.length > 0 ? (
        <div className="rounded-md border">
          <Table>
            <TableHeader className="bg-gray-100">
              <TableRow>
                {visibleColumns.registration_number && (
                  <TableHead className="font-bold text-gray-600">ID</TableHead>
                )}
                {visibleColumns.firstname && (
                  <TableHead className="font-bold text-gray-600">First Name</TableHead>
                )}
                {visibleColumns.lastname && (
                  <TableHead className="font-bold text-gray-600">Last Name</TableHead>
                )}
                {visibleColumns.email && (
                  <TableHead className="font-bold text-gray-600">Email</TableHead>
                )}
                {visibleColumns.position && (
                  <TableHead className="font-bold text-gray-600">Position</TableHead>
                )}
                {visibleColumns.service && (
                  <TableHead className="font-bold text-gray-600">Service</TableHead>
                )}
                {visibleColumns.roles && (
                  <TableHead className="font-bold text-gray-600">Roles</TableHead>
                )}
                <TableHead className="text-right font-bold text-gray-600">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  {visibleColumns.registration_number && <TableCell>{user.registration_number}</TableCell>}
                  {visibleColumns.firstname && <TableCell>{user.firstname}</TableCell>}
                  {visibleColumns.lastname && <TableCell>{user.lastname}</TableCell>}
                  {visibleColumns.email && <TableCell>{user.email}</TableCell>}
                  {visibleColumns.position && <TableCell>{user.position}</TableCell>}
                  {visibleColumns.service && <TableCell>{user.service?.name ?? "Unassigned"}</TableCell>}
                  {visibleColumns.roles && (
                    <TableCell>{user.roles.map((role) => role.name).join(", ")}</TableCell>
                  )}
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost">
                          <MoreVertical className="w-5 h-5" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => handleUpdateUser(user.id)}
                          className="text-blue-500"
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          Update
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleDeleteUser(user.id)}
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
        !loading && !error && <p className="text-gray-500">No users found.</p>
      )}
    </div>
  );
}
