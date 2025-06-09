"use client";

import React from "react";
import { Gantt, ViewMode, Task as GanttTask } from "gantt-task-react";
import "gantt-task-react/dist/index.css";
import ProjectTooltip from "./TooltipProject";

// Le type d’une tâche Gantt
export type Task = {
  id: number;
  name: string;
  start: string | Date;
  end: string | Date;
  progress: number;
  color: string;
  status: string;
  due?: string | Date;
  launch?: string | Date;
};

interface ProjectTimelineProps {
  data: Task[];
}

const ProjectTimeline: React.FC<ProjectTimelineProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return <p className="text-center text-gray-500">Aucune tâche valide.</p>;
  }

  // Légende : extraire les statuts uniques et leurs couleurs
  const statusLegend = Array.from(
    new Map(
      data.map((task) => [
        task.status,
        { color: task.color, name: task.status },
      ])
    ).values()
  );

  // Fonction pour transformer les tâches vers le format Gantt
  const transformToGanttTasks = (tasks: Task[]): GanttTask[] => {
    return tasks
      .filter((task) => {
        const isValid =
          !!task &&
          !!task.start &&
          !!task.end &&
          !isNaN(new Date(task.start).getTime()) &&
          !isNaN(new Date(task.end).getTime());

        if (!isValid) {
          console.warn("Tâche ignorée (invalide pour le Gantt)", task);
        }

        return isValid;
      })
      .map((task) => {
        const startDate =
          task.start instanceof Date ? task.start : new Date(task.start);
        const endDate =
          task.end instanceof Date ? task.end : new Date(task.end);

        return {
          id: String(task.id),
          name: task.name ?? "Sans nom",
          start: startDate,
          end: endDate,
          type: "task",
          progress: task.progress ?? 0,
          styles: {
            backgroundColor: task.color ?? "#999",
            progressColor: "#555",
          },
          // 👇 champs personnalisés
          custom: {
            due: task["due"] ? new Date(task["due"]) : null,
            launch: task["launch"] ? new Date(task["launch"]) : null,
            status: task.status,
          },
        } as GanttTask & {
          custom: {
            due: Date | null;
            launch: Date | null;
            status?: string;
          };
        };
      });
  };

  return (
    <div
      className="relative w-full"
      style={{
        height: "400px",
        overflow: "hidden",
      }}
    >
      <div
        className="h-full w-full"
        style={{
          overflow: "auto",
          paddingBottom: "60px",
        }}
      >
        <div
          style={{
            minWidth: "1000px",
            width: `${Math.max(1000, data.length * 55)}px`,
            minHeight: "100%",
          }}
        >
          <Gantt
            tasks={transformToGanttTasks(data)}
            columnWidth={55}
            locale="en"
            barFill={80}
            barCornerRadius={2}
            fontSize="12px"
            viewMode={ViewMode.Month}
            listCellWidth="135px"
            TooltipContent={ProjectTooltip}
          />
        </div>
      </div>

      <div className="sticky bottom-0 left-0 right-0 bg-white dark:bg-gray-900 z-50 border-t border-gray-200 dark:border-gray-700 py-3 px-4">
        <div className="flex flex-wrap gap-4 justify-center">
          {statusLegend.map((status, index) => (
            <div key={index} className="flex items-center">
              <div
                className="w-4 h-4 rounded-sm mr-2"
                style={{ backgroundColor: status.color }}
              ></div>
              <span className="text-sm capitalize">
                {status?.name?.toLowerCase()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectTimeline;
