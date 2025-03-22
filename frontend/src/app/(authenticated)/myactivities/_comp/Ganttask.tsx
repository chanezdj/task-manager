"use client";
import React from "react";
import { Gantt } from "gantt-task-react";
import "gantt-task-react/dist/index.css";
import { useTasks } from "../view-model";
import TaskTooltip from "./TaskTooltip";
import { Loader2 } from "lucide-react";

const GanttChart = ({ activityId }) => {
  const { ganttasks, loading, error, dataFetched } = useTasks(activityId);

  return (
    <div className="w-full h-full flex flex-col bg-white">
      <h2 className="text-lg font-bold p-4 text-center">Gantt Chart</h2>

      {(loading || !dataFetched) && (
        <div className="flex justify-center items-center p-4">
          <Loader2 className="animate-spin w-6 h-6 text-gray-600" />
          <span className="ml-2">Loading...</span>
        </div>
      )}
      {error && (
        <p className="text-red-500 p-4 text-center">Errors : {error.message}</p>
      )}
      {!loading && dataFetched && ganttasks.length === 0 && (
        <p className="p-4 text-center">No tasks available</p>
      )}

      {ganttasks.length > 0 && (
        <div className="flex-1 overflow-x-auto p-4">
          <div className="min-w-[900px]">
            <Gantt
              tasks={ganttasks}
              TooltipContent={TaskTooltip}
              listCellWidth=""
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default GanttChart;
