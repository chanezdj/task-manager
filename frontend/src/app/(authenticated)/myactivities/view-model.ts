"use client";

import { useEffect, useState } from "react";
import { listActivitiesAction } from "@/actions/activities";

export function useMyActivities() {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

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
