"use client";

import { listTaskAction } from "@/actions/task";
import { useEffect, useState } from "react";
// import { listActivitiesAction } from "@/actions/activities";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import tinycolor from "tinycolor2";
import { TaskType } from "../tasks/model";

export function useGanttTask(activityId: string) {
  const [ganttasks, setGantTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const [dataFetched, setDataFetched] = useState(false);
  useEffect(() => {
    if (!activityId) return;

    const fetchGanttTasks = async () => {
      setLoading(true);
      try {
        const result = await listTaskAction(
          undefined,
          activityId,
          undefined,
          undefined
        );

        if (!result?.data.data || !Array.isArray(result.data.data)) {
          throw new Error("Les données de l'API sont invalides ou vides.");
        }
        //console.log(result.data.data);
        const formattedTasks = result.data.data.map(
          (task: TaskType, index: number | string) => {
            const startDate = task.start_date
              ? new Date(task.start_date)
              : new Date();
            const endDate = task.end_date
              ? new Date(task.end_date)
              : task.due_date
              ? new Date(task.due_date)
              : new Date();

            const duration = Math.ceil(
              (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
            );

            const taskColor = task.status?.color;
            const darkerColor = tinycolor(taskColor).darken(20).toString();
            return {
              id: task.id || index,
              name: task.title || "Sans titre",
              start: startDate,
              end: endDate,
              progress: task.progress ?? 0,
              type: "task",
              duration,
              userFirstname: task.user?.firstname || "Inconnu",
              userLastname: task.user?.lastname || "Inconnu",

              channels:
                Array.isArray(task.channels) &&
                task.channels.every(
                  (ch) => typeof ch === "object" && "name" in ch
                )
                  ? task.channels.map((ch) => ch.name).join(", ")
                  : "Non spécifié",

              styles: {
                backgroundColor: taskColor,
                progressColor: darkerColor,
                textColor: "#ffffff",
              },
            };
          }
        );

        setGantTasks(formattedTasks);
        //console.log("formatted", formattedTasks);
        setDataFetched(true);
      } catch (err) {
        if (err instanceof Error) {
          setError(err);
        } else {
          setError(new Error("Erreur inconnue"));
        }
      } finally {
        setLoading(false);
      }
    };

    fetchGanttTasks();
  }, [activityId]);
  const id = activityId;
  const router = useRouter();

  const handleViewTask = (taskId: string) => {
    router.push(`/myactivities/${id}/Activitytasks/show/${taskId}`);
  };

  return {
    handleViewTask,
    ganttasks,
    loading,
    error,
    dataFetched,
  };
}

export const useTasks = (activityId: string) => {
  const [detailTask, setDetailTask] = useState(<TaskType[]>[]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dataFetched, setDataFetched] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(5);
  const [totalPages, setTotalPages] = useState(1);
  const router = useRouter();
  const { permissions, loadingp } = useAuth();
  const canEdit =
    !loadingp &&
    (permissions.includes("edit-task") || permissions.includes("edit-my-task"));

  const canDelete =
    !loadingp &&
    (permissions.includes("delete-task") ||
      permissions.includes("delete-my-task"));
  const canCreate =
    !loadingp &&
    (permissions.includes("create-task") ||
      permissions.includes("create-my-task"));

  useEffect(() => {
    if (!activityId) return;

    const fetchTasks = async () => {
      setLoading(true);
      try {
        const result = await listTaskAction(
          undefined,
          activityId,
          currentPage,
          perPage
        );

        if (!result?.data.data || !Array.isArray(result.data.data)) {
          throw new Error("Les données de l'API sont invalides ou vides.");
        }
        setDetailTask(result.data.data);
        setTotalPages(result.data.meta.last_page);

        setDataFetched(true);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Erreur inconnue");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [activityId, currentPage, perPage]);

  const id = activityId;
  const handleUpdateTask = (taskId: string) => {
    console.log("to update ", taskId, canEdit);
    router.push(`/myactivities/${id}/Activitytasks/update/${taskId}`);
  };
  const handleViewTask = (taskId: string) => {
    router.push(`/myactivities/${id}/Activitytasks/show/${taskId}`);
  };
  const handleCreateTask = () => {
    router.push(`/myactivities/${id}/Activitytasks/create`);
  };
  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return {
    handleCreateTask,
    handleUpdateTask,
    handleViewTask,
    detailTask,

    loading,
    error,
    dataFetched,
    canCreate,
    canEdit,
    canDelete,
    perPage,
    setPerPage,
    currentPage,
    prevPage,
    nextPage,
    setCurrentPage,
    totalPages,
  };
};
