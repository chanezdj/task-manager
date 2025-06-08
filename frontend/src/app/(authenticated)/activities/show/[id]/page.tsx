"use client";
import ActivityDetails from "@/app/(authenticated)/activities/_comp/ActivityDetails";
import { useParams } from "next/navigation";

export default function ActivityDetailPage() {
  const params = useParams();
  const ActivityId = params.id ? parseInt(params.id as string, 10) : 0;

  return <ActivityDetails activityId={ActivityId} />;
}
