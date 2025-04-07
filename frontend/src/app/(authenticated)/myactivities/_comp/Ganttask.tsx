"use client";
import React from "react";
import { Gantt } from "gantt-task-react";
import "gantt-task-react/dist/index.css";
import { useTasks } from "../view-model";
import TaskTooltip from "./TaskTooltip";

const GanttChart = ({ activityId }) => {
  const { ganttasks, loading, error, dataFetched , handleViewTask,} = useTasks(activityId);

  return (
    <div className="w-full h-full flex flex-col bg-white">
      <h2 className="text-lg font-bold p-4 text-center">Gantt Chart</h2>

      {error && (
        <p className="text-red-500 p-4 text-center">Errors : {error.message}</p>
      )}
      {!loading && dataFetched && ganttasks.length === 0 && (
        <p className="p-4 text-center text-gray-600">
          The Gantt chart will be displayed once you create tasks.
        </p>
      )}

      {ganttasks.length > 0 && (
        <div className="flex-1 overflow-x-auto p-4">
          <div className="min-w-[900px]">
            <Gantt
              tasks={ganttasks}
              TooltipContent={TaskTooltip}
              listCellWidth=""
              onClick={(task) => handleViewTask(task.id)}

                 className="cursor-pointer hover:bg-gray-100"
              
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default GanttChart;
