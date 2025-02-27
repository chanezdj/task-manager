"use client";

import { useEffect, useState } from "react";
import { listUsersAction } from "@/actions/users";
import { Edit, Trash, Eye } from "lucide-react";
import { User } from "@/app/users/model";
import { useUserActions } from "@/app/users/view-model";

export default function UsersPage() {
  const {
    //handleShowUser,
    handleUpdateUser,
    handleDeleteUser,
  } = useUserActions();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchUsers() {
      setLoading(true);
      const result = await listUsersAction();

      if (result.success && Array.isArray(result.data.data)) {
        setUsers(result.data.data);
      } else {
        setError(result.error || "Données invalides reçues.");
      }

      setLoading(false);
    }
    fetchUsers();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Liste des Utilisateurs</h1>

      {loading && <p className="text-gray-500">Chargement...</p>}
      {error && <p className="text-red-500">Erreur : {error}</p>}

      {!loading && !error && users.length > 0 ? (
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-4 py-2">Matricule</th>
              <th className="border border-gray-300 px-4 py-2">Firstname</th>
              <th className="border border-gray-300 px-4 py-2">Lastname</th>
              <th className="border border-gray-300 px-4 py-2">Email</th>
              <th className="border border-gray-300 px-4 py-2">Position</th>
              <th className="border border-gray-300 px-4 py-2">Service</th>
              <th className="border border-gray-300 px-4 py-2">Roles</th>
              <th className="border border-gray-300 px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">
                  {user.registration_number}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {user.firstname}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {user.lastname}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {user.email}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {user.position}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {user.service?.name ?? "Non assigné"}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {user.roles.map((role) => role.name).join(", ")}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  <div className="flex gap-2">
                    {/* <button
                      className="p-2 bg-gray-600 text-white rounded-md hover:bg-gray-500"
                      onClick={() => handleShowUser(user.id)}
                    >
                      <Eye className="w-5 h-5" />
                    </button> */}
                    <button
                      className="p-2 bg-blue-600 text-white rounded-md hover:bg-blue-500"
                      onClick={() => handleUpdateUser(user.id)}
                    >
                      <Edit className="w-5 h-5" />
                    </button>
                    <button
                      className="p-2 bg-red-600 text-white rounded-md hover:bg-red-500"
                      onClick={() => handleDeleteUser(user.id)}
                    >
                      <Trash className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        !loading &&
        !error && <p className="text-gray-500">Aucun utilisateur trouvé.</p>
      )}
    </div>
  );
}
