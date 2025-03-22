"use client";

import { useEffect, useState } from "react";
import {
  Flag,
  User,
  CalendarDays,
  CalendarCheck,
  CalendarX,
  AlarmClock,
  BadgeCheck,
  Activity,
  RadioTower,
  LineChart,
} from "lucide-react";
import { getTaskByIdAction } from "@/actions/task";
import DetailsCard from "@/components/DetailCard";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface TaskDetailsProps {
  taskId: number;
}

export default function DetailTask({ taskId }: TaskDetailsProps) {
  const [task, setTask] = useState<any>(null);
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

  if (loading) return <p className="text-center text-gray-500">Loading...</p>;
  if (!task)
    return <p className="text-center text-gray-500">Invalid task ID.</p>;

  const details = [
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
    {
      icon: AlarmClock,
      label: "Deadline",
      value: task.deadline,
      color: "text-purple-600",
    },
    {
      icon: BadgeCheck,
      label: "Status",
      value: task.status?.name ?? "Not defined",
      color: "text-yellow-600",
    },
    {
      icon: Activity,
      label: "Activity type",
      value: task.activity?.type_activity?.name ?? "Not defined",
      color: "text-indigo-600",
    },
    {
      icon: RadioTower,
      label: "Channels",
      value: task.channels?.map((c) => c.name).join(", ") || "Not defined",
      color: "text-pink-600",
    },
    {
      icon: LineChart,
      label: "Progress",
      value: task.progress,
      color: "text-purple-600",
    },
  ];

  const historySections = [
    {
      title: "Assigned Users",
      content: generateTable(
        task.users_history,
        ["Name", "Email", "Assignment date"],
        ["firstname lastname", "email", "assigned_at"]
      ),
    },
    {
      title: "Priorities",
      content: generateTable(
        task.priorities_history,
        ["Name", "Change date"],
        ["name", "changed_at"]
      ),
    },
    {
      title: "Statuses",
      content: generateTable(
        task.statuses_history,
        ["Name", "Change date"],
        ["name", "changed_at"]
      ),
    },
  ];

  return (
    <DetailsCard
      title={task.title}
      description={task.description}
      details={details}
      historySections={historySections}
    />
  );
}

function generateTable(data: any[], headers: string[], fields: string[]) {
  return (
    <Table>
      <TableHeader className="bg-gray-100">
        <TableRow>
          {headers.map((h, i) => (
            <TableHead key={i}>{h}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.length > 0 ? (
          data.map((item, i) => (
            <TableRow key={i}>
              {fields.map((f, j) => (
                <TableCell key={j}>
                  {f
                    .split(" ")
                    .map((k) => item[k])
                    .join(" ")}
                </TableCell>
              ))}
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell
              colSpan={headers.length}
              className="text-center text-gray-500"
            >
              No data.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
