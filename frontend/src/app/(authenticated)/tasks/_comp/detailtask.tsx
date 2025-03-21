"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Flag, User, CalendarDays,LineChart, CalendarCheck, CalendarX, AlarmClock, BadgeCheck, Activity, RadioTower } from "lucide-react";
import { getTaskByIdAction } from "@/actions/task";

interface TaskDetailsProps {
  taskId: number;
}

interface TaskHistoryItem {
  id: number;
  name: string;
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
  title: string;
  description: string;
  start_date: string;
  due_date: string;
  end_date?: string;
  deadline: string;
  status: TaskHistoryItem | null;
  priority: TaskHistoryItem | null;
  user: { id: number; firstname: string; lastname: string } | null;
  activity: { id: number; name: string } | null;
  type_activity: { id: number; name: string } | null;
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
  

  if (loading) return <p className="text-center text-gray-500">Loading...</p>;
  if (!task) return <p className="text-center text-gray-500">Invalid task ID.</p>;

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 p-6">
      <Card className="w-full max-w-3xl bg-white dark:bg-gray-800 shadow-xl border border-gray-300 dark:border-gray-700 rounded-2xl overflow-hidden">
        <CardHeader className="text-center py-6 bg-gray-200 dark:bg-gray-700">
          <CardTitle className="text-3xl font-bold text-gray-900 dark:text-gray-100">{task.title}</CardTitle>
          <p className="text-lg text-gray-600 dark:text-gray-300 mt-2">{task.description || "No description"}</p>
        </CardHeader>

        <CardContent className="p-8 space-y-6 text-gray-800 dark:text-gray-300">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: Flag, label: "Priority", value: task.priority?.name ?? "Not defined", color: "text-red-600" },
              { icon: User, label: "Assigned to", value: task.user ? `${task.user.firstname} ${task.user.lastname}` : "Not assigned", color: "text-green-600" },
              { icon: CalendarDays, label: "Start date", value: task.start_date, color: "text-blue-600" },
              { icon: CalendarCheck, label: "Due date", value: task.due_date, color: "text-red-600" },
              { icon: CalendarX, label: "End date", value: task.end_date || "Not defined", color: "text-gray-600" },
              { icon: AlarmClock, label: "Deadline", value: task.deadline, color: "text-purple-600" },
              { icon: BadgeCheck, label: "Status", value: task.status?.name ?? "Not defined", color: "text-yellow-600" },
              { icon: Activity, label: "Activity type", value: task.activity?.type_activity?.name ?? "Not defined", color: "text-indigo-600" },
              { icon: RadioTower, label: "Channels", value: task.channels && task.channels.length > 0 ? task.channels.map(c => c.name).join(", ") : "Not defined", color: "text-pink-600" },
              { icon: LineChart, label: "Progress", value: task.progress, color: "text-purple-600" },
            ].map(({ icon: Icon, label, value, color }, index) => (
              <div key={index} className="flex items-center gap-3 text-lg font-medium bg-gray-100 dark:bg-gray-700 p-3 rounded-lg shadow-sm">
                <Icon className={`w-6 h-6 ${color}`} />
                <p className="text-lg font-medium">{label} :</p>
                <p className="text-lg font-semibold">{value}</p>
              </div>
            ))}
          </div>

          {/* History Tables */}
          <div className="mt-6">
          <h2 className="text-xl font-semibold text-center">Change History</h2>


            {/* Priority History */}
            <h3 className="text-xl font-semibold mt-4">Assigned Users</h3>
            <div className="rounded-md border">
              <Table>
                <TableHeader className="bg-gray-100">
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Assignment date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {task.users_history.length > 0 ? (
                    task.users_history.map((user, index) => (
                      <TableRow key={`${user.id}-${index}`}>
                        <TableCell>{user.firstname} {user.lastname}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{user.assigned_at}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={3} className="text-center text-gray-500">No assignment history.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
              </div>
            <h3 className="text-xl font-semibold mt-4">Priorities</h3>
            <div className="rounded-md border">
              <Table>
                <TableHeader className="bg-gray-100">
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Change date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {task.priorities_history.length > 0 ? (
                    task.priorities_history.map((priority, index) => (
                      <TableRow key={`${priority.id}-${index}`}>
                        <TableCell>{priority.name}</TableCell>
                        <TableCell>{priority.changed_at}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={2} className="text-center text-gray-500">No priority history.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Status History */}
            <h3 className="text-xl font-semibold mt-4">Statuses</h3>
            <div className="rounded-md border">
              <Table>
                <TableHeader className="bg-gray-100">
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Change date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {task.statuses_history.length > 0 ? (
                    task.statuses_history.map((status, index) => (
                      <TableRow key={`${status.id}-${index}`}>
                        <TableCell>{status.name}</TableCell>
                        <TableCell>{status.changed_at}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={2} className="text-center text-gray-500">No status history.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Assigned Users History */}
          
        
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
