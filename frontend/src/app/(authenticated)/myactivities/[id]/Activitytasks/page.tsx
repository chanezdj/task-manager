"use client";
import { useParams } from "next/navigation";
import GanttChart from "@/app/(authenticated)/myactivities/_comp/Ganttask";

import { useTasks } from "../../view-model";
import { LoaderIcon } from "lucide-react";

export default function ActivityTasksPage() {
  const params = useParams();
  const activityId = params?.id ? parseInt(params.id as string, 10) : undefined;
  const { loading, dataFetched } = useTasks(activityId);

  if (loading || !dataFetched) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <LoaderIcon className="animate-spin w-6 h-6 text-gray-600" />
        <span className="ml-2">Loading...</span>
      </div>
    );
  }

  return (
    <div className="w-full h-[80vh] p-2">
      {" "}
      {/* Réduisez le padding */}
      <GanttChart activityId={activityId} />
    </div>
  );
}
