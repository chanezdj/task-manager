"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Calendar,
  Clock,
  FileText,
  Layers,
  Tag,
  Briefcase,
} from "lucide-react";
import { getActivityByIdAction } from "@/actions/activities";

interface ActivityDetailsProps {
  activityId: number;
}

export default function ActivityDetails({ activityId }: ActivityDetailsProps) {
  const [activity, setActivity] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivityDetails = async () => {
      try {
        // Simule une API pour récupérer les détails de l'activité
        const response = await getActivityByIdAction(activityId);

        setActivity(response.data.data);
      } catch (error) {
        console.error("Error fetching activity details", error);
      } finally {
        setLoading(false);
      }
    };

    fetchActivityDetails();
  }, [activityId]);

  if (loading) return <p className="text-center text-gray-500">Loading...</p>;
  if (!activity)
    return <p className="text-center text-gray-500">Activity not found.</p>;

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <Card className="w-full max-w-3xl bg-white dark:bg-gray-800 shadow-xl border border-gray-200 dark:border-gray-700 rounded-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            {activity.title}
          </CardTitle>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            {activity.description}
          </p>
        </CardHeader>

        <CardContent className="p-8 space-y-6 text-gray-800 dark:text-gray-300">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <p className="flex items-center gap-3">
              <FileText
                className="text-blue-600 dark:text-blue-400"
                size={22}
              />
              <span className="font-bold">Type:</span>{" "}
              {activity.type_activity?.name ?? "N/A"}
            </p>
            <p className="flex items-center gap-3">
              <Briefcase
                className="text-green-600 dark:text-green-400"
                size={22}
              />
              <span className="font-bold">Service:</span>{" "}
              {activity.service?.name ?? "N/A"}
            </p>
            <p className="flex items-center gap-3">
              <Calendar
                className="text-purple-600 dark:text-purple-400"
                size={22}
              />
              <span className="font-bold">Start Date:</span>{" "}
              {activity.start_date}
            </p>
            <p className="flex items-center gap-3">
              <Calendar className="text-red-600 dark:text-red-400" size={22} />
              <span className="font-bold">Due Date:</span> {activity.due_date}
            </p>
            <p className="flex items-center gap-3">
              <Calendar
                className="text-gray-600 dark:text-gray-400"
                size={22}
              />
              <span className="font-bold">End Date:</span>{" "}
              {activity.end_date ?? "Not finished"}
            </p>
            <p className="flex items-center gap-3">
              <Tag className="text-yellow-600 dark:text-yellow-400" size={22} />
              <span className="font-bold">Status:</span> {activity.status}
            </p>
          </div>

          <div className="border-t border-gray-300 dark:border-gray-700 pt-4">
            <p className="flex items-center gap-3 text-lg font-bold text-gray-900 dark:text-gray-100">
              <Clock className="text-gray-600 dark:text-gray-400" size={22} />{" "}
              Created At
            </p>
            <p className="text-gray-500 dark:text-gray-400">
              {activity.created_at}
            </p>
          </div>
          <div className="border-t border-gray-300 dark:border-gray-700 pt-4">
            <p className="flex items-center gap-3 text-lg font-bold text-gray-900 dark:text-gray-100">
              <Layers className="text-gray-600 dark:text-gray-400" size={22} />{" "}
              Last Updated
            </p>
            <p className="text-gray-500 dark:text-gray-400">
              {activity.updated_at}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
