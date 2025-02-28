"use client"; // Assurez-vous que c'est bien exécuté côté client

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation"; // Utilisez 'next/navigation' pour éviter l'erreur
import { useServiceViewModel } from "@/app/services/view-model";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/input";
import { MoreVertical, Search, ChevronDown, Edit, Trash, Plus } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuCheckboxItem
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

export default function ServiceList() {
  const { services, loading, error, handleUpdateService, handleDeleteService } = useServiceViewModel();
  const [filteredServices, setFilteredServices] = useState(services);
  const [search, setSearch] = useState("");

  const [visibleColumns, setVisibleColumns] = useState({
    ID: true,
    Name: true,
    Users: true,
  });

  const router = useRouter(); // Déclarez useRouter ici

  useEffect(() => {
    if (!search) {
      setFilteredServices(services);
    } else {
      const lowercasedSearch = search.toLowerCase();
      setFilteredServices(
        services.filter((service) =>
          service.name.toLowerCase().includes(lowercasedSearch)
        )
      );
    }
  }, [search, services]);

  const handleAddNewService = () => {
    // Rediriger vers la page de création de service
    router.push("/services/create");
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Services</h1>

      {/* Nouveau service */}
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

        {/* Bouton de création de service */}
        <Button onClick={() => handleAddNewService()} variant="outline" 
        className="ml-auto bg-gray-100 text-gray-900 hover:bg-gray-200 border border-gray-300">
          <Plus className="w-5 h-5 mr-2" />
          New Service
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

      {!loading && !error && filteredServices.length > 0 ? (
        <div className="overflow-x-auto max-w-6xl mx-auto rounded-md border">
          <Table className="table-auto w-full">
            <TableHeader className="bg-gray-100">
              <TableRow>
                <TableHead className="min-w-[80px] text-left">ID</TableHead>
                <TableHead className="min-w-[200px] text-left">Name</TableHead>
                <TableHead className="min-w-[250px] text-left">Users</TableHead>
                <TableHead className="min-w-[80px] text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredServices.map((service) => (
                <TableRow key={service.id}>
                  <TableCell className="min-w-[80px]">{service.id}</TableCell>
                  <TableCell className="min-w-[200px]">{service.name}</TableCell>
                  <TableCell className="min-w-[250px] truncate">
                    {service.users.map((user) => user.email).join(", ")}
                  </TableCell>
                  <TableCell className="min-w-[80px] text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="w-5 h-5 text-gray-600" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => handleUpdateService(service.id)}
                          className="text-blue-500"
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          Update
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleDeleteService(service.id)}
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
        !loading && !error && <p className="text-gray-500 text-center">No services found.</p>
      )}
    </div>
  );
}
