"use client";

import { Edit, Trash, PlusCircle } from "lucide-react";
import { useRoleActions, useRoleList } from "@/app/roles/view-model";

export default function RolePage() {
  const { handleCreateRole, handleUpdateRole, handleDeleteRole } =
    useRoleActions();
  const { Roles, loading, error } = useRoleList();

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Roles:</h1>
        <button
          className="bg-green-600 text-white px-4 py-2 rounded-md flex items-center gap-2 hover:bg-green-500"
          onClick={handleCreateRole}
        >
          <PlusCircle className="w-5 h-5" />
          New
        </button>
      </div>

      {loading && <p className="text-gray-500">Chargement...</p>}
      {error && <p className="text-red-500">Erreur : {error}</p>}

      {!loading && !error && Roles.length > 0 ? (
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-4 py-2">ID</th>
              <th className="border border-gray-300 px-4 py-2">Name</th>
              <th className="border border-gray-300 px-4 py-2">Permissions</th>
              <th className="border border-gray-300 px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {Roles.map((Role) => (
              <tr key={Role.id} className="hover:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">{Role.id}</td>
                <td className="border border-gray-300 px-4 py-2">
                  {Role.name}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {Role.permissions
                    .map((permission) => permission.name)
                    .join(", ")}
                </td>
                <td className="flex gap-2">
                  <button
                    className="p-2 bg-blue-600 text-white rounded-md hover:bg-blue-500"
                    onClick={() => handleUpdateRole(Role.id)}
                  >
                    <Edit className="w-5 h-5" />
                  </button>
                  <button
                    className="p-2 bg-red-600 text-white rounded-md hover:bg-red-500"
                    onClick={() => handleDeleteRole(Role.id)}
                  >
                    <Trash className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        !loading &&
        !error && <p className="text-gray-500">Aucun rôle trouvé.</p>
      )}
    </div>
  );
}
