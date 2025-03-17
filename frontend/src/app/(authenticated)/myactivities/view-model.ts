"use client";

import { useEffect, useState } from "react";
import { listActivitiesAction } from "@/actions/activities";
import { Activity, ActivitySchema } from "./model";

export function useMyActivities() {
    const [activities, setActivities] = useState<Activity[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchActivities() {
          setLoading(true);
          try {
            const result = await listActivitiesAction();
    
            if (result.success && Array.isArray(result.data)) {
              setActivities(result.data);
            } else {
              setError(result.error || "Données invalides reçues.");
            }
          } catch (err) {
            setError("Une erreur s'est produite lors du chargement des activités.");
            console.error("Erreur de chargement :", err);
          }
          setLoading(false);
        }
        fetchActivities();
      }, []);
    return { activities, loading, error };
}
