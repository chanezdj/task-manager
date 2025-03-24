"use client";

import { useParams } from "next/navigation";
import GanttChart from "@/app/(authenticated)/myactivities/_comp/Ganttask";
import DetailsTasks from "../../_comp/DetailsTask";
import { useTasks } from "../../view-model";
import { Loader2 } from "lucide-react";

export default function ActivityTasksPage() {
  const params = useParams();
  const activityId = params?.id ? parseInt(params.id as string, 10) : undefined;
  const { loading, dataFetched } = useTasks(activityId);

  if (loading || !dataFetched) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <Loader2 className="animate-spin w-6 h-6 text-gray-600" />
        <span className="ml-2">Loading...</span>
      </div>
    );
  }

  return (
    <div className="w-full h-screen flex flex-col items-center justify-center p-4">
      {/* Conteneur du diagramme de Gantt */}
      <div className="w-full max-w-[80vw] h-[70vh] bg-white shadow-lg rounded-lg p-4 overflow-x-auto">
        <GanttChart activityId={activityId} />
      </div>
      {/* Titre + Tableau des tâches */}
      <div className="mt-6 w-full max-w-[80vw]">
        <h2 className="text-xl font-bold text-gray-700 mb-4 text-center">
          Task Details
        </h2>
        <DetailsTasks activityId={activityId} />
      </div>
    </div>
  );
}
