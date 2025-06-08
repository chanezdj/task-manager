// src/app/(authenticated)/myactivities/[id]/page.tsx
"use client";
import { useParams } from "next/navigation";
import CommentList from "@/app/(authenticated)/comments/_comp/CommentList";

export default function ActivityPage() {
  const { id } = useParams(); // Récupérer l'ID de l'activité

  if (!id) {
    return <div>Erreur: activity id manquant</div>;
  }

  return (
    <div className="p-4">
      <CommentList activityId={id as string} />
    </div>
  );
}
