"use client";
import { Card, CardContent } from "@/components/ui/card";
import { useMyActivities } from "../view-model";
import Link from "next/link";

export default function MyActivitiesList() {
  const { activities, loading, error } = useMyActivities();

  if (loading) return <p className="text-gray-700 dark:text-gray-300">Loading...</p>;
  if (error) return <p className="text-red-500 dark:text-red-400">Erreur : {error}</p>;

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen">
      {/* Titre principal */}
      <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">My Activities</h1>

      {/* Liste des activités */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {activities.map((activity) => (
          <Card key={activity.id} className="p-4 shadow-md bg-white dark:bg-gray-900 border dark:border-gray-700">
            <CardContent>
              <Link href={`/myactivities/${activity.id}`} className="text-lg font-semibold text-red-500 dark:text-red-400 hover:underline">
                {activity.title}
              </Link>
              <p className="text-gray-600 dark:text-gray-300 mt-2 font-bold">{activity.description}</p>
              <span
                className={`
                  ${activity.status === "terminé" ? "text-green-500 dark:text-green-400 font-bold" : ""}
                  ${activity.status === "en cours" ? "text-violet-500 dark:text-violet-400 font-bold" : ""}
                  ${activity.status === "en attente" ? "text-blue-500 dark:text-blue-400 font-bold" : ""}
                `}
              >
                {activity.status}
              </span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
