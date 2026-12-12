import React from "react";
import { projectsData } from "@/lib/data";
import WorkCard from "./work-card";

export default function WorkCards() {
  return (
    <div id="work" className="flex scroll-mt-28 flex-col items-center justify-center py-28">
      {projectsData.map((project, index) => (
        <WorkCard key={project.title} {...project} reversed={index % 2 === 1} />
      ))}
    </div>
  );
}
