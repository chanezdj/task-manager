"use client";

import { listTaskAction } from "@/actions/task";
import { useEffect, useState } from "react";
// import { listActivitiesAction } from "@/actions/activities";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import tinycolor from "tinycolor2";

// export function useMyActivities() {
//   const [activities, setActivities] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const { user, loadingp } = useAuth();

//   useEffect(() => {
//     // Vérifier si user est disponible avant d'exécuter la requête
//     if (!loadingp && user?.service?.id) {
//       const getActivities = async () => {
//         try {
//           setLoading(true); // Début du chargement
//           const { success, data, error } = await listActivitiesAction(
//             undefined,
//             undefined,
//             user.service.id,
//             undefined
//           );

//           if (success) {
//             setActivities(data.data);
//           } else {
//             setError(error || "Erreur lors du chargement des activités.");
//           }
//         } catch (err) {
//           setError("Une erreur inattendue est survenue.");
//         } finally {
//           setLoading(false); // Fin du chargement
//         }
//       };

//       getActivities();
//     }
//   }, [loadingp, user]); // Dépendance sur `loadingp` et `user`

//   // Tant que `loadingp` est `true`, on affiche seulement "Loading..."
//   if (loadingp) {
//     return { activities: [], loading: true, error: "" };
//   }

//   return { activities, loading, error };
// }

export const useTasks = (activityId) => {
  const getRandomColor = () => {
    const colors = ["#dc2626", "#374151", "#9ca3af", "#111827", "#4b5563"];
    return colors[Math.floor(Math.random() * colors.length)];
  };
  const [ganttasks, setGantTasks] = useState([]);
  const [detailTask, setDetailTask] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [dataFetched, setDataFetched] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(3);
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

        const formattedTasks = result.data.data.map((task, index) => {
          const startDate = task.start_date
            ? new Date(task.start_date)
            : new Date();
          const endDate = task.end_date
            ? new Date(task.end_date)
            : task.due_date
            ? new Date(task.due_date)
            : new Date();

          const duration = Math.ceil(
            (endDate - startDate) / (1000 * 60 * 60 * 24)
          );

          const taskColor = getRandomColor();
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
            channels: Array.isArray(task.channels)
              ? task.channels.map((ch) => ch.name).join(", ")
              : "Non spécifié",
            styles: {
              backgroundColor: taskColor, // Couleur de la tâche
              progressColor: darkerColor, // Couleur foncée pour la progression
              textColor: "#ffffff", // Texte en blanc pour contraste
            },
          };
        });

        setGantTasks(formattedTasks);
        //console.log("formatted", formattedTasks);
        setDataFetched(true);
      } catch (err) {
        console.error("❌ Erreur lors du chargement des tâches :", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [activityId, currentPage, perPage]);

  const id = activityId;
  const handleUpdateTask = (taskId: string) => {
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
    ganttasks,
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
