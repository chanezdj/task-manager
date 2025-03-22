"use client";
import React from "react";

const TaskTooltip = ({ task }) => {
  return (
    <div className="bg-white shadow-lg p-2 rounded border border-gray-300 text-sm">
      <p>
        <strong>Duration:</strong> {task.duration} days
      </p>
      <p>
        <strong>User:</strong> {task.userFirstname} {task.userLastname}
      </p>
      <p>
        <strong>Channels:</strong> {task.channels || "None"}
      </p>
      <p>
        <strong>Progress:</strong> {task.progress}%
      </p>
    </div>
  );
};

export default TaskTooltip;
