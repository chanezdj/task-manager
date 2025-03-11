"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Clock, FileText, Layers, Tag, Briefcase } from "lucide-react";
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
  if (!activity) return <p className="text-center text-gray-500">Activity not found.</p>;

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 p-6">
      <Card className="w-full max-w-3xl bg-white dark:bg-gray-800 shadow-xl border border-gray-300 dark:border-gray-700 rounded-2xl overflow-hidden">
        <CardHeader className="text-center py-6 bg-gray-200 dark:bg-gray-700">
          <CardTitle className="text-3xl font-bold text-gray-900 dark:text-gray-100">{activity.title}</CardTitle>
          <p className="text-lg text-gray-600 dark:text-gray-300 mt-2">{activity.description}</p>
        </CardHeader>

        <CardContent className="p-8 space-y-6 text-gray-800 dark:text-gray-300">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: FileText, label: "Type", value: activity.type_activity?.name ?? "N/A", color: "text-blue-600" },
              { icon: Briefcase, label: "Service", value: activity.service?.name ?? "N/A", color: "text-green-600" },
              { icon: Calendar, label: "Start Date", value: activity.start_date, color: "text-purple-600" },
              { icon: Calendar, label: "Due Date", value: activity.due_date, color: "text-red-600" },
              { icon: Calendar, label: "End Date", value: activity.end_date ?? "Not finished", color: "text-gray-600" },
              { icon: Tag, label: "Status", value: activity.status, color: "text-yellow-600" }
            ].map(({ icon: Icon, label, value, color }, index) => (
              <p key={index} className="flex items-center gap-3 text-lg font-medium bg-gray-100 dark:bg-gray-700 p-3 rounded-lg shadow-sm">
                <Icon className={`${color} dark:${color.replace('-600', '-400')}`} size={24} />
                <span className="font-semibold">{label}:</span> {value}
              </p>
            ))}
          </div>

          <div className="border-t border-gray-300 dark:border-gray-700 pt-4 space-y-4">
            {[
              { icon: Clock, label: "Created At", value: activity.created_at, color: "text-indigo-600" },
              { icon: Layers, label: "Last Updated", value: activity.updated_at, color: "text-teal-600" }
            ].map(({ icon: Icon, label, value, color }, index) => (
              <div key={index} className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg shadow-sm">
                <p className="flex items-center gap-3 text-lg font-bold text-gray-900 dark:text-gray-100">
                  <Icon className={`${color} dark:${color.replace('-600', '-400')}`} size={22} /> {label}
                </p>
                <p className="text-gray-500 dark:text-gray-400 mt-1">{value}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}