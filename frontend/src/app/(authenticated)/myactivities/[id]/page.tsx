"use client";

import ActivityDetails from "@/app/(authenticated)/activities/_comp/ActivityDetails";
import { useParams } from "next/navigation";

export default function ActivityDetailPage() {
  const params = useParams();
  const activityId = params?.id ? parseInt(params.id as string, 10) : null;

  if (!activityId) {
    return <p>Loading...</p>;
  }

  return <ActivityDetails activityId={activityId} />;
}
