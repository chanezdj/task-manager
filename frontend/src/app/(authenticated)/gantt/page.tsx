"use client";
import { useDashboard } from "@/app/(authenticated)/dashboard/view-model";

import ProjectTimelineChart from "@/app/(authenticated)/dashboard/_comp/ProjectByYearChart";

import { LoaderIcon } from "lucide-react";

export default function DashboardPage() {
  const {
    srByMonth,
    srByWeight,
    srByChannel,
    loading,
    srByStatus,
    projectByYear,
    year,
    setYear,
  } = useDashboard();

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <LoaderIcon className="w-8 h-8 animate-spin text-gray-400" />
      </div>
    );

  return (
    <div className="p-6 space-y-8">
      {/* Disposition organique */}

      <ProjectTimelineChart data={projectByYear} />
    </div>
  );
}
