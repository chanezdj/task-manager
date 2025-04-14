"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ReactNode } from "react";
import { Activity, FileText, ListTodo } from "lucide-react"; // Icônes modernes

export default function ActivityLayout({ children }: { children: ReactNode }) {
  const params = useParams();
  const activityId = params?.id ? parseInt(params.id as string, 10) : null;

  if (!activityId) {
    return <p>Loading...</p>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* 🔹 Sous-navbar modernisée */}
      <nav className="bg-gray-100 dark:bg-gray-800 shadow-sm px-4 py-2 flex justify-center gap-6 text-xs font-medium text-gray-700 dark:text-gray-300">
        <Link href={`/myactivities/${activityId}`} className="sub-nav-link">
          <Activity className="h-4 w-4 text-red-600" />
          <span>Activity</span>
        </Link>
        <Link
          href={`/myactivities/${activityId}/Activitytasks`}
          className="sub-nav-link"
        >
          <ListTodo className="h-4 w-4 text-red-600" />
          <span> Gantt Tasks</span>
        </Link>
        <Link
          href={`/myactivities/${activityId}/comments`}
          className="sub-nav-link"
        >
          <FileText className="h-4 w-4 text-red-600" />
          <span>Repository</span>
        </Link>
      </nav>

      {/* 🔹 Contenu de la page */}
      <main className="p-6">{children}</main>
    </div>
  );
}
