"use client";
import React from "react";
import { Gantt } from "gantt-task-react";
import "gantt-task-react/dist/index.css";
import { useTasks } from "../view-model";
import TaskTooltip from "./TaskTooltip";

const GanttChart = ({ activityId }) => {
  console.log("📌 GanttChart monté avec activityId :", activityId);

  const { ganttasks, loading, error, dataFetched } = useTasks(activityId);

  return (
    <div className="p-5">
      <h2 className="text-lg font-bold mb-4">Diagramme de Gantt</h2>

      {loading && <p>loading..</p>}
      {error && <p className="text-red-500">Erreur : {error.message}</p>}
      {!loading && dataFetched && ganttasks.length === 0 && (
        <p>Aucune tâche disponible</p>
      )}

      {ganttasks.length > 0 && (
        <Gantt tasks={ganttasks} TooltipContent={TaskTooltip} />
      )}
    </div>
  );
};

export default GanttChart;
