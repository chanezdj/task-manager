"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  CalendarCheck,
  CalendarX,
  Tag,
  Briefcase,
  Clock,
  Layers,
  Gauge,
  CalendarClock,
  HourglassIcon,
} from "lucide-react";
import { getActivityByIdAction } from "@/actions/activities";
import DetailsCard from "@/components/DetailCard";
import { ActivityDetailsType } from "../model";

interface ActivityDetailsProps {
  activityId: number;
}

export default function ActivityDetails({ activityId }: ActivityDetailsProps) {
  const [activity, setActivity] = useState<ActivityDetailsType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivityDetails = async () => {
      try {
        //console.log(activityId);
        const response = await getActivityByIdAction(activityId);
        setActivity(response.data.data);
      } catch (error) {
        console.error("Error fetching activity details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchActivityDetails();
  }, [activityId]);

  if (loading) return <p className="text-center text-gray-500">Loading...</p>;
  if (!activity)
    return <p className="text-center text-gray-500">Program not found.</p>;
  const details = [
    {
      icon: Layers,
      label: "Type",
      value: activity.type_activity?.name ?? "N/A",
      color: "text-blue-600",
    },
    {
      icon: Briefcase,
      label: "Service",
      value: activity.service?.name ?? "N/A",
      color: "text-green-600",
    },
    {
      icon: CalendarDays,
      label: "Start date",
      value: activity.start_date,
      color: "text-blue-600",
    },
    {
      icon: CalendarCheck,
      label: "RFA",
      value: activity.due_date,
      color: "text-red-600",
    },
    {
      icon: CalendarX,
      label: "End date",
      value: activity.end_date || "Not defined",
      color: "text-purple-600",
    },
    {
      icon: CalendarClock,
      label: "Launch date",
      value: activity.launch_date || "Not defined",
      color: "text-pink-600",
    },
    {
      icon: Tag,
      label: "Status",
      value: (
        <span
          className="inline-block px-2 py-1 text-xs font-semibold rounded-full text-white"
          style={{
            backgroundColor: activity.status?.color || "#f0ad4e", // Couleur dynamique
          }}
        >
          {activity.status?.name ?? "N/A"}
        </span>
      ),
      color: "text-yellow-600",
    },
    {
      icon: HourglassIcon,
      label: "Mandays",
      value: activity.mandays,
      color: "text-yellow-600",
    },
    {
      icon: Gauge,
      label: "Weight",
      value: (
        <span
          className="inline-block px-2 py-1 text-xs font-semibold rounded-full text-white"
          style={{
            backgroundColor: activity.weight?.color || "#6B7280", // Couleur dynamique
          }}
        >
          {activity.weight?.name ?? "N/A"}
        </span>
      ),
      className: "col-span-1",
    },
    {
      icon: Clock,
      label: "Created at",
      value: activity.created_at,
      color: "text-indigo-600",
      className: "col-span-2",
    },
    {
      icon: Layers,
      label: "Last updated",
      value: activity.updated_at,
      color: "text-teal-600",
      className: "col-span-2",
    },
  ];

  return (
    <div className="flex justify-center items-center ">
      <DetailsCard
        title={activity.title}
        description={activity.description}
        details={details}
      />
    </div>
  );
}
