"use client";
import React from "react";
// adapte le chemin
import { Task as GanttTask } from "gantt-task-react";

export interface CustomTask extends GanttTask {
  channels?: { id: number; name: string }[];
  userFirstname?: string;
  userLastname?: string;
}
interface TaskTooltipProps {
  task: CustomTask;
  fontSize: string;
  fontFamily: string;
}

const TaskTooltip: React.FC<TaskTooltipProps> = ({
  task,
  fontSize,
  fontFamily,
}) => {
  return (
    <div
      style={{
        fontSize,
        fontFamily,
        backgroundColor: "white",
        padding: 8,
        borderRadius: 4,
        border: "1px solid #ccc",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        maxWidth: 300,
      }}
    >
      <p>
        <strong>Duration:</strong>{" "}
        {(task.end.getTime() - task.start.getTime()) / (1000 * 60 * 60 * 24)}{" "}
        days
      </p>
      <p>
        <strong>User:</strong> {task.userFirstname} {task.userLastname}
      </p>
      <p>
        <strong>Channels:</strong>{" "}
        {Array.isArray(task.channels) && task.channels.length > 0
          ? task.channels.map((ch) => ch.name).join(", ")
          : "None"}
      </p>
      <p>
        <strong>Progress:</strong> {task.progress}%
      </p>
    </div>
  );
};

export default TaskTooltip;
