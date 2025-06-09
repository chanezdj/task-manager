"use client";

import { useEffect, useState } from "react";
import { getTaskByIdAction } from "@/actions/task";
import TableHistorique from "@/app/(authenticated)/tasks/_comp/tableHistorique";
import DetailsCard from "@/components/DetailCard";
import {
  Flag,
  User,
  CalendarDays,
  CalendarCheck,
  CalendarX,
  Activity,
  RadioTower,
  Layers,
  History,
  Tag,
  LoaderIcon,
  HourglassIcon,
} from "lucide-react";

interface TaskDetailsProps {
  taskId: number;
}

interface TaskHistoryItem {
  id: number;
  name: string;
  color: string;
  changed_at: string;
}

interface UserHistoryItem {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  assigned_at: string;
}

interface Task {
  mandays: number;
  title: string;
  description: string;
  start_date: string;
  due_date: string;
  end_date?: string;
  deadline: string;
  status: TaskHistoryItem | null;
  priority: TaskHistoryItem | null;
  user: { id: number; firstname: string; lastname: string } | null;
  activity: {
    id: number;
    title: string;
    // description: string;
    // start_date: string;
    // due_date: string;
    type_activity: { id: number; name: string } | null;
    service_id: number;
  } | null;
  channels: { id: number; name: string }[];
  users_history: UserHistoryItem[];
  statuses_history: TaskHistoryItem[];
  priorities_history: TaskHistoryItem[];
}

export default function DetailTask({ taskId }: TaskDetailsProps) {
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const response = await getTaskByIdAction(taskId);
        setTask(response.data);
      } catch (error) {
        console.error("Error fetching task:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [taskId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-10">
        <LoaderIcon className="w-6 h-6 animate-spin" />
      </div>
    );
  }

  if (!task)
    return <p className="text-center text-gray-500">Invalid task ID.</p>;

  const details = [
    {
      icon: Activity,
      label: "Activity",
      value: task.activity?.title ?? "Not defined",
      color: "text-indigo-600",
    },
    {
      icon: Layers,
      label: "Activity Type",
      value: task.activity?.type_activity?.name ?? "Not defined",
      color: "text-indigo-600",
    },
    {
      icon: Tag,
      label: "Status",
      value: (
        <span
          className="inline-block px-2 py-1 text-xs font-semibold rounded-full text-white"
          style={{
            backgroundColor: task.status?.color || "#f0ad4e", // Couleur dynamique
          }}
        >
          {task.status?.name ?? "N/A"}
        </span>
      ),
      color: "text-yellow-600",
    },
    {
      icon: Flag,
      label: "Priority",
      value: task.priority?.name ?? "Not defined",
      color: "text-red-600",
    },
    {
      icon: User,
      label: "Assigned to",
      value: task.user
        ? `${task.user.firstname} ${task.user.lastname}`
        : "Not assigned",
      color: "text-green-600",
    },
    {
      icon: RadioTower,
      label: "Channels",
      value: task.channels?.map((c) => c.name).join(", ") || "Not defined",
      color: "text-pink-600",
    },
    {
      icon: HourglassIcon,
      label: "Mandays",
      value: task.mandays,
      color: "text-yellow-600",
    },
    {
      icon: CalendarDays,
      label: "Start date",
      value: task.start_date,
      color: "text-blue-600",
    },
    {
      icon: CalendarCheck,
      label: "Due date",
      value: task.due_date,
      color: "text-red-600",
    },
    {
      icon: CalendarX,
      label: "End date",
      value: task.end_date || "Not defined",
      color: "text-gray-600",
    },
  ];

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 p-6">
      <DetailsCard
        title={task.title}
        description={task.description}
        details={details}
      >
        <div>
          <hr className="my-6 border-t-2 border-gray-300 dark:border-gray-600 mt-4" />
        </div>

        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow-lg mt-6">
          <div className="flex items-center justify-center gap-2">
            <History className="w-6 h-6 text-gray-800 dark:text-white" />
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white uppercase tracking-wide">
              Task History
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6">
            <TableHistorique
              title="Assigned Users"
              columns={["Name", "Assigned At"]}
              data={task.users_history.map((user) => [
                <span className="font-semibold" key={user.id}>
                  {user.firstname} {user.lastname}
                </span>,
                user.assigned_at,
              ])}
            />

            <TableHistorique
              title="Priorities"
              columns={["Name", "Changed At"]}
              data={task.priorities_history.map((priority) => [
                <span className="font-semibold" key={priority.id}>
                  {priority.name}
                </span>,
                priority.changed_at,
              ])}
            />

            <TableHistorique
              title="Statuses"
              columns={["Name", "Changed At"]}
              data={task.statuses_history.map((status) => [
                <span className="font-semibold" key={status.id}>
                  {status.name}
                </span>,
                status.changed_at,
              ])}
            />
          </div>
        </div>
      </DetailsCard>
    </div>
  );
}
