import { useEffect, useState } from "react";
import { checkSession } from "@/actions/auth"; // Assure-toi d'avoir une API pour récupérer le profil
import { Card } from "@/components/ui/card";

export default function ProfileDetails() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const profile = await checkSession(); // Récupération des données du profil
        setUser(profile);
      } catch (error) {
        console.error("Erreur lors de la récupération du profil", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <p className="text-center">Chargement...</p>;

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-6">
      <Card className="w-full max-w-lg bg-white p-8 rounded-xl shadow-xl">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Mon Profil
        </h2>
        {user ? (
          <div className="space-y-4">
            <p>
              <strong>Numéro d'inscription :</strong> {user.registration_number}
            </p>
            <p>
              <strong>Nom :</strong> {user.firstname} {user.lastname}
            </p>
            <p>
              <strong>Position :</strong> {user.position}
            </p>
            <p>
              <strong>Email :</strong> {user.email}
            </p>
            <p>
              <strong>Service :</strong> {user.service?.name ?? "Non attribué"}
            </p>
            <p>
              <strong>Rôles :</strong>{" "}
              {user.roles && user.roles.length > 0
                ? user.roles.map((role: any) => role.name).join(", ")
                : "Aucun rôle attribué"}
            </p>
            <p>
              <strong>Permissions :</strong>{" "}
              {user.permissions && user.permissions.length > 0
                ? user.permissions.join(", ")
                : "Aucune permission attribuée"}
            </p>
          </div>
        ) : (
          <p className="text-center text-gray-500">
            Aucune information disponible
          </p>
        )}
      </Card>
    </div>
  );
}
