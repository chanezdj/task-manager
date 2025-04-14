"use client";
import React from "react";
import { Gantt } from "gantt-task-react";
import "gantt-task-react/dist/index.css";
import { useGanttTask } from "../view-model";
import TaskTooltip from "./TaskTooltip";

const GanttChart = ({ activityId }) => {
  const { ganttasks, loading, error, dataFetched, handleViewTask } =
    useGanttTask(activityId);

  return (
    // <div className="w-full h-full flex flex-col bg-white">
    <>
      <h2 className="text-lg font-bold p-4 text-center">Gantt Chart</h2>

      {error && (
        <p className="text-red-500 p-4 text-center">Error: {error.message}</p>
      )}
      {!loading && dataFetched && ganttasks.length === 0 && (
        <p className="p-4 text-center text-gray-600">
          The Gantt chart will be displayed once you create tasks.
        </p>
      )}

      {ganttasks.length > 0 && (
        //<div className="flex-1 w-full overflow-auto p-1">
        <div style={{ width: "100%", minWidth: "1000px" }}>
          <Gantt
            tasks={ganttasks}
            TooltipContent={TaskTooltip}
            columnWidth={20} // Largeur très réduite
            locale="eng"
            barFill={80}
            barCornerRadius={2}
            fontSize="10px"
            dateFormat={{
              day: "numeric", // Seulement le numéro du jour
              month: "", // Masque le mois
              year: "", // Masque l'année
              weekday: "", // Masque le jour de la semaine
            }}
            headerHeight={0}
            listCellWidth="120px" // Colonne étroite pour les noms
            listCellRenderer={({ task }) => (
              <span className="text-xs truncate">{task.name}</span>
            )}
            onClick={(task) => handleViewTask(task.id)}
            viewMode="Week"
          />
        </div>
        //</div>
      )}
    </>
  );
};

export default GanttChart;
