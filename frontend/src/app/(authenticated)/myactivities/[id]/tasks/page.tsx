"use client";

import { useParams } from "next/navigation";

export default function ActivityTasksPage() {
  const params = useParams();
  const activityId = params?.id ? parseInt(params.id as string, 10) : null;

  return (
    <div>
      <h2>📋 Tâches de l'activité {activityId}</h2>
      <p>Liste des tâches ici...</p>
    </div>
  );
}
