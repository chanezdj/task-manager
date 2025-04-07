"use client";

// import { useMyActivities } from "../view-model";
import Link from "next/link";
import { format } from "date-fns";
import fr from "date-fns/locale/fr";
import { CalendarDays, AlarmClock, Layers, LoaderIcon } from "lucide-react";
import DetailsCard from "@/components/DetailCard";
import { useActivityList } from "../../activities/view-model";
import PaginationComponent from "@/components/Pagination";

export default function MyActivitiesList({
  typeFilter,
}: {
  typeFilter?: string;
}) {
  const {
    activities,
    loading,
    error,
    currentPage,
    nextPage,
    totalPages,
    setCurrentPage,
    prevPage,
  } = useActivityList(typeFilter);
  // Dynamically set the title based on the typeFilter
  const typeMap: Record<string, string> = {
    project: "My Projects",
    SR: "My SRs",
    qtd: "My QTD Activities",
  };

  const title = typeFilter
    ? typeMap[typeFilter] || "My Activities"
    : "My Activities";
  <div className="flex justify-center items-center">
    {loading && <LoaderIcon className="w-6 h-6 animate-spin" />}

    {error && <p className="text-red-500 text-center">Error: {error}</p>}
  </div>;

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6">
        {title}
      </h1>

      {/* Grille ajustable pour afficher les cartes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {activities.map((activity) => (
          <DetailsCard
            key={activity.id}
            title={
              <Link
                href={`/myactivities/${activity.id}`}
                className="text-lg font-extrabold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-500 underline"
              >
                {activity.title}
              </Link>
            }
            description={
              <span className="text-sm text-gray-600 dark:text-gray-300 truncate">
                {activity.description}
              </span>
            }
          >
            <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 text-sm mt-0">
              <Layers className="w-4 h-4 text-blue-500" />
              <span>Type :{activity.type_activity?.name ?? "N/A"}</span>
            </div>

            {/* Date de début avec icône */}
            <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 text-sm mt-1">
              <CalendarDays className="w-4 h-4 text-green-500" />
              <span> Start at :{activity.start_date ?? "No Date"}</span>
            </div>
          </DetailsCard>
        ))}
      </div>
      <PaginationComponent
        currentPage={currentPage}
        totalPages={totalPages}
        prevPage={prevPage}
        nextPage={nextPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}
