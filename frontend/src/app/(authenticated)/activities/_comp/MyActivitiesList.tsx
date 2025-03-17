"use client";

import { Card, CardContent } from "@/components/ui/card";
import { useMyActivities } from "../view-model";
import Link from "next/link";
import { format } from "date-fns";
import fr from "date-fns/locale/fr";
import { CalendarDays, AlarmClock } from "lucide-react";

export default function MyActivitiesList() {
  const { activities, loading, error } = useMyActivities();

  if (loading)
    return (
      <p className="text-gray-700 dark:text-gray-300 text-lg">Loading...</p>
    );
  if (error)
    return (
      <p className="text-red-500 dark:text-red-400 text-lg font-bold">
        Error : {error}
      </p>
    );

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6">
        My Activities
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {activities.map((activity) => (
          <Card
            key={activity.id}
            className="w-64 h-62 shadow-lg bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl flex flex-col justify-between p-4"
          >
            <CardContent className="flex flex-col items-center text-center">
              <Link
                href={`/myactivities/${activity.id}`}
                className="text-lg font-extrabold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-500 underline"
              >
                {activity.title}
              </Link>

              <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">
                {activity.description}
              </p>

              <p className="text-yellow-500 font-bold flex uppercase items-center gap-2 mt-2">
                {activity.status}
              </p>

              <div className="text-sm text-gray-600 dark:text-gray-400 flex flex-col items-center gap-1 mt-2">
                {activity.start_date && (
                  <p className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-blue-500" />
                    {format(new Date(activity.start_date), "dd MMMM yyyy", {
                      locale: fr,
                    })}
                  </p>
                )}
                {activity.due_date && (
                  <p className="flex items-center gap-2">
                    <AlarmClock className="w-4 h-4 text-red-500" />
                    {format(new Date(activity.due_date), "dd MMMM yyyy", {
                      locale: fr,
                    })}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
