"use client";

import React from "react";
import { Gantt, ViewMode, Task } from "gantt-task-react";
import "gantt-task-react/dist/index.css";
import ProjectTooltip from "./TooltipProject";

interface ProjectTimelineProps {
  data: Task[];
}

const ProjectTimeline: React.FC<ProjectTimelineProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return <p className="text-center text-gray-500">Aucune tâche valide.</p>;
  }

  // Extraire les statuts uniques et leurs couleurs
  const statusLegend = Array.from(
    new Map(
      data.map((task) => [
        task.status,
        { color: task.color, name: task.status },
      ])
    ).values()
  );

  return (
    <div
      className="relative w-full"
      style={{
        height: "400px", // Hauteur fixe pour le conteneur parent
        overflow: "hidden", // Cache le débordement global
      }}
    >
      {/* Conteneur de scroll */}
      <div
        className="h-full w-full"
        style={{
          overflow: "auto", // Scroll horizontal ET vertical
          paddingBottom: "60px", // Espace pour la légende
        }}
      >
        {/* Contenu avec largeur dynamique */}
        <div
          style={{
            minWidth: "1000px", // Largeur minimale fixe
            width: `${Math.max(1000, data.length * 55)}px`, // Largeur dynamique
            minHeight: "100%", // Garantit la hauteur minimale
          }}
        >
          <Gantt
            tasks={data}
            columnWidth={55}
            locale="en"
            barFill={80}
            barCornerRadius={2}
            fontSize="12px"
            viewMode={ViewMode.Month}
            listCellWidth="135px"
            start={new Date("2025-01-01")}
            end={new Date("2025-12-31")}
            TooltipContent={ProjectTooltip}
          />
        </div>
      </div>

      {/* Légende fixe */}
      <div className="sticky bottom-0 left-0 right-0 bg-white dark:bg-gray-900 z-50 border-t border-gray-200 dark:border-gray-700 py-3 px-4">
        <div className="flex flex-wrap gap-4 justify-center">
          {statusLegend.map((status, index) => (
            <div key={index} className="flex items-center">
              <div
                className="w-4 h-4 rounded-sm mr-2"
                style={{ backgroundColor: status.color }}
              ></div>
              <span className="text-sm capitalize">
                {status.name.toLowerCase()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectTimeline;
