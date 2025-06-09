"use client";
import React from "react";
import { Task as GanttTask } from "gantt-task-react";

interface TooltipProps {
  task: GanttTask & {
    custom?: {
      due?: Date | null;
      launch?: Date | null;
      status?: string;
    };
  };
  fontSize: string;
  fontFamily: string;
}

const ProjectTooltip: React.FC<TooltipProps> = ({
  task,
  fontSize,
  fontFamily,
}) => {
  return (
    <div
      className="bg-white shadow-lg p-2 rounded border border-gray-300 text-sm"
      style={{ fontSize, fontFamily }}
    >
      <p>
        <strong>{task.name}</strong>
      </p>

      <p>
        <strong>Start:</strong> {task.start ? task.start.toDateString() : "N/A"}
      </p>
      <p>
        <strong>End:</strong> {task.end ? task.end.toDateString() : "N/A"}
      </p>

      <p>
        <strong>Due Date:</strong>{" "}
        {task.custom?.due ? task.custom.due.toDateString() : "N/A"}
      </p>

      <p>
        <strong>Launch Date:</strong>{" "}
        {task.custom?.launch ? task.custom.launch.toDateString() : "N/A"}
      </p>

      <p>
        <strong>Status:</strong> {task.custom?.status ?? "Not Defined"}
      </p>
    </div>
  );
};

export default ProjectTooltip;
