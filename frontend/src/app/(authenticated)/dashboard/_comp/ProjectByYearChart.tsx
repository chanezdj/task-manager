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

  return (
    <>
      <div style={{ width: "100%", minWidth: "1000px" }}>
        <Gantt
          tasks={data}
          columnWidth={60}
          locale="en"
          barFill={80}
          barCornerRadius={2}
          fontSize="12px"
          viewMode={ViewMode.Month}
          listCellWidth="120px"
          start={new Date("2025-01-01")}
          end={new Date("2025-12-31")}
          TooltipContent={ProjectTooltip}
        />
      </div>
    </>
  );
};

export default ProjectTimeline;
