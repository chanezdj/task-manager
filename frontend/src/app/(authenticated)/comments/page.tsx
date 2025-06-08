"use client";
import CommentsList from "@/app/(authenticated)/comments/_comp/CommentList";

import { useParams } from "next/navigation";

export default function CommentsPage() {
  const params = useParams();
  const activityId = Number(params?.id); // ou params.activityId selon ton routeur

  return <CommentsList activityId={activityId} />;
}
