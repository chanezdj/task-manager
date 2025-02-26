"use client";
import { useServiceViewModel } from "@/app/services/view-model";
import { PlusCircle, Edit, Trash } from "lucide-react";

export default function ServiceList() {
  const {
    services,
    loading,
    error,
    handleUpdateService,
    handleDeleteService,
    handleCreateService,
  } = useServiceViewModel();

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Services :</h1>
        <button
          className="bg-green-600 text-white px-4 py-2 rounded-md flex items-center gap-2 hover:bg-green-500"
          onClick={handleCreateService}
        >
          <PlusCircle className="w-5 h-5" />
          New
        </button>
      </div>

      {loading && <p className="text-gray-500">Chargement...</p>}
      {error && <p className="text-red-500">Erreur : {error}</p>}

      {!loading && !error && services.length > 0 ? (
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-4 py-2">ID</th>
              <th className="border border-gray-300 px-4 py-2">Nom</th>
              <th className="border border-gray-300 px-4 py-2">Utilisateurs</th>
              <th className="border border-gray-300 px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service) => (
              <tr key={service.id} className="hover:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">
                  {service.id}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {service.name}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {service.users.map((user) => user.email).join(", ")}
                </td>
                <td className="flex gap-2">
                  <button
                    className="p-2 bg-blue-600 text-white rounded-md hover:bg-blue-500"
                    onClick={() => handleUpdateService(service.id)}
                  >
                    <Edit className="w-5 h-5" />
                  </button>
                  <button
                    className="p-2 bg-red-600 text-white rounded-md hover:bg-red-500"
                    onClick={() => handleDeleteService(service.id)}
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
        !error && <p className="text-gray-500">Aucun service trouvé.</p>
      )}
    </div>
  );
}
