"use client";
import React from "react";

const ProjectTooltip = ({ task }) => {
  return (
    <div className="bg-white shadow-lg p-2 rounded border border-gray-300 text-sm">
      <p>
        <strong>{task.name}</strong>
      </p>

      <p>
        <strong>Due Date:</strong>{" "}
        {task.due ? new Date(task.due).toDateString() : ""}
      </p>
      <p>
        <strong>End Date:</strong>{" "}
        {task.end ? task.end.toDateString() : "Not Finished "}
      </p>

      <p>
        <strong>Launch Date:</strong>{" "}
        {task.launch ? new Date(task.launch).toDateString() : "Not Launched "}
      </p>
      <p>
        <strong>Status:</strong> {task.status || "Not Defined"}
      </p>
    </div>
  );
};

export default ProjectTooltip;
