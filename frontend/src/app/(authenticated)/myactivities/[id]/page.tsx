"use client";

import ActivityDetails from "@/app/(authenticated)/activities/_comp/ActivityDetails";
import { useParams } from "next/navigation";
import DetailsTasks from "../_comp/DetailsTask";

export default function ActivityDetailPage() {
  const params = useParams();
  const activityId = params?.id ? parseInt(params.id as string, 10) : null;

  if (!activityId) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <ActivityDetails activityId={activityId} />
      <div className="mt-6 w-full max-w-[80vw]">
        <h2 className="text-xl font-bold text-gray-700 mb-4 text-center">
          Activity Tasks
        </h2>
        <DetailsTasks activityId={activityId} />
      </div>
    </>
  );
}
