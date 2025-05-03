"use client";
import Link from "next/link";
import { format } from "date-fns";
import fr from "date-fns/locale/fr";
import {
  CalendarDays,
  AlarmClock,
  Layers,
  Loader2,
  Flag,
  Gauge,
  Activity,
  Clock,
  Hourglass,
  Eye,
} from "lucide-react";
import { useActivityList } from "../../activities/view-model";
import PaginationComponent from "@/components/Pagination";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";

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
    perPage,
    setPerPage,
  } = useActivityList(typeFilter);

  // Dynamically set the title based on the typeFilter
  const typeMap: Record<string, string> = {
    project: "My Projects",
    SR: "My Service Requests",
    qtd: "My Daily Programs",
  };

  const title = typeFilter
    ? typeMap[typeFilter] || "My Activities"
    : "My Activities";

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return "Invalid date";
    }
    return format(date, "PP", { locale: fr });
  };

  return (
    <div className="space-y-6">
      {/* Modern and beautiful title section */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-700 dark:text-white">
            {title}
          </h1>
          <p className="text-muted-foreground">
  {activities?.length === 0
    ? "Not found"
    : `${activities?.length} ${activities?.[0]?.type_activity?.name}${activities?.length > 1 ? 's' : ''} found`}
</p>

        </div>

        <div className="flex items-center gap-2 mt-2 sm:mt-0">
          <label
            htmlFor="perPage"
            className="text-sm text-muted-foreground whitespace-nowrap"
          >
            Items per page:
          </label>
          <Input
            id="perPage"
            type="number"
            min={1}
            max={100}
            value={perPage}
            onChange={(e) => {
              const value = Math.min(100, Math.max(1, Number(e.target.value)));
              setPerPage(value);
            }}
            className="w-20 text-center"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {loading &&
          Array.from({ length: 4 }).map((_, i) => (
            <Card key={`skeleton-${i}`} className="animate-pulse">
              <CardHeader>
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
                <div className="flex gap-2 pt-2">
                  <div className="h-6 w-20 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                  <div className="h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                </div>
              </CardContent>
            </Card>
          ))}

        {error && (
          <div className="col-span-full text-center py-10">
            <p className="text-red-500">Error loading activities: {error}</p>
          </div>
        )}

        {activities?.map((activity) => (
          <Card
            key={activity.id}
            className="hover:shadow-lg hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300 border border-red-200 dark:border-blue-900"
          >
            <CardHeader className="pb-3 ">
              <div className="flex justify-between items-start gap-2">
                <CardTitle className="text-lg font-semibold leading-tight line-clamp-2 flex items-center group relative">
                  {/* L'icône d'œil positionnée absolument à gauche */}
                  <Link
                    href={`/myactivities/${activity.id}`}
                    className="hover:text-red-600 dark:hover:text-red-600 transition-colors absolute left-0 opacity-0 group-hover:opacity-100"
                  >
                    <Eye className="w-5 h-5 text-red-500 dark:text-red-500" />
                  </Link>

                  {/* Titre avec marge conditionnelle */}
                  <span className="group-hover:ml-6 group-hover:text-red-600 dark:group-hover:text-red-600 transition-all duration-200">
                    {activity.title}
                  </span>
                </CardTitle>

                {activity.status && (
                  <Badge
                    className="flex-shrink-0"
                    style={{
                      backgroundColor: `${activity.status.color}20`,
                      borderColor: activity.status.color,
                      color: activity.status.color,
                    }}
                  >
                    {activity.status.name}
                  </Badge>
                )}
              </div>
            </CardHeader>

            <CardContent className="space-y-3">
              {activity.description && (
                <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                  {activity.description}
                </p>
              )}

              <div className="flex flex-wrap gap-2 mt-2">
                {activity.type_activity && (
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Layers className="w-3 h-3" />
                    {activity.type_activity.name}
                  </Badge>
                )}

                {activity.weight && (
                  <div className="flex flex-col items-center justify-center border rounded px-2 py-1 text-sm">
                    <Gauge
                      className="w-4 h-4"
                      style={{
                        color: activity.weight.color ?? "#cccccc",
                        fontSize: "20px",
                      }}
                    />
                    <span className="mt-1 text-xs text-center">
                      {activity.weight.name}
                    </span>
                  </div>
                )}

                {activity.mandays && (
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Hourglass className="w-3 h-3" />
                    {activity.mandays} days
                  </Badge>
                )}
              </div>

              <div className="space-y-2 pt-2 text-sm">
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <CalendarDays className="w-4 h-4 text-blue-500 flex-shrink-0" />
                  <span>
                    Start:{" "}
                    {activity.start_date
                      ? formatDate(activity.start_date)
                      : "-"}
                  </span>
                </div>

                {activity.due_date && (
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <Clock className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    <span>Due: {formatDate(activity.due_date)}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      {/* Pagination */}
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
