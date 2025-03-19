"use client";
import React from "react";

const TaskTooltip = ({ task }) => {
  return (
    <div className="bg-white shadow-lg p-2 rounded border border-gray-300 text-sm">
      <p>
        <strong>Durée:</strong> {task.duration} jours
      </p>
      <p>
        <strong>Utilisateur:</strong> {task.userFirstname} {task.userLastname}
      </p>
      <p>
        <strong>Canaux:</strong> {task.channels || "Aucun"}
      </p>
      <p>
        <strong>Progression:</strong> {task.progress}%
      </p>
    </div>
  );
};

export default TaskTooltip;
