"use client";

import { useParams } from "next/navigation";
import GanttChart from "@/app/(authenticated)/myactivities/_comp/Ganttask";
import DetailsTasks from "../../_comp/DetailsTask";

export default function ActivityTasksPage() {
  const params = useParams();
  const activityId = params?.id ? parseInt(params.id as string, 10) : undefined;

  return (
    <>
      <GanttChart activityId={activityId} />
      <DetailsTasks activityId={activityId} />
    </>
  );
}
