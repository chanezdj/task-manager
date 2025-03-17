"use client";

import { useEffect, useState } from "react";
import { listActivitiesAction } from "@/actions/activities";
import { useAuth } from "@/context/AuthContext";

export function useMyActivities() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user, loadingp } = useAuth();

  useEffect(() => {
    // Vérifier si user est disponible avant d'exécuter la requête
    if (!loadingp && user?.service?.id) {
      const getActivities = async () => {
        try {
          setLoading(true); // Début du chargement
          const { success, data, error } = await listActivitiesAction(
            user.service.id
          );

          if (success) {
            setActivities(data);
          } else {
            setError(error || "Erreur lors du chargement des activités.");
          }
        } catch (err) {
          setError("Une erreur inattendue est survenue.");
        } finally {
          setLoading(false); // Fin du chargement
        }
      };

      getActivities();
    }
  }, [loadingp, user]); // Dépendance sur `loadingp` et `user`

  // Tant que `loadingp` est `true`, on affiche seulement "Loading..."
  if (loadingp) {
    return { activities: [], loading: true, error: "" };
  }

  return { activities, loading, error };
}
