import React from "react";
import { projectsData } from "@/lib/data";
import WorkCard from "./work-card";

export default function WorkCards() {
  return (
    <div className="flex flex-col items-center justify-center py-28">
      {projectsData.map((project, index) => (
        <WorkCard key={index} {...project} />
      ))}
    </div>
  );
}