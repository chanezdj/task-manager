"use client";

import { useEffect, useState } from "react";
import { listActivitiesAction } from "@/actions/activities";

export function useMyActivities() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // view model hda ytn7a myactivityes sera un dossier dakhel activites qui affiche les activites dun seul service   lis
  //list activites tweli  ida kn fiha id tafficher que les activites de id service données sinn elle affiche  tt les activités
  useEffect(() => {
    const getActivities = async () => {
      const { success, data, error } = await listActivitiesAction();
      if (success) {
        setActivities(data);
      } else {
        setError(error || "Erreur lors du chargement des activités.");
      }
      setLoading(false);
    };

    getActivities();
  }, []);

  return { activities, loading, error };
}
