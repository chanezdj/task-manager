"use client";
import React from "react";
import { Gantt, ViewMode } from "gantt-task-react";
import "gantt-task-react/dist/index.css";
import { useGanttTask } from "../view-model";
import TaskTooltip from "./TaskTooltip";
interface GanttChartProps {
  activityId: string;
}
const GanttChart = ({ activityId }: GanttChartProps) => {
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
            columnWidth={20}
            locale="en"
            barFill={80}
            barCornerRadius={2}
            fontSize="10px"
            headerHeight={0}
            listCellWidth="120px"
            onClick={(task) => handleViewTask(task.id)}
            viewMode={ViewMode.Day}
          />
        </div>
        //</div>
      )}
    </>
  );
};

export default GanttChart;
