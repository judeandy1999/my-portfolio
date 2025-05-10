import React from "react";
import Image from "next/image";
import { skillsData } from "@/lib/data";
import SectionContainer from "./section-container";

export default function SkillsGrid() {
  return (
    <SectionContainer title="Skills">
      <div className="grid grid-cols-5 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-8 gap-2">
        {skillsData.map((skill, index) => (
          <div
            key={index}
            className="relative group flex flex-col items-center justify-center text-center gap-2"
          >
            {/* Skill Icon with Hover Animation */}
            <div className="w-12 h-12 transform transition-transform duration-300 group-hover:scale-120">
              <Image
                src={`/icons/${skill.toLowerCase().replace(/\s+/g, "-")}.svg`} // Dynamically load the SVG based on the skill name
                alt={skill}
                width={34}
                height={34}
                className="object-contain"
              />
            </div>

            {/* Tooltip */}
            <div className="absolute top-[-1.8rem] left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white text-xs rounded-md px-2 py-1">
              {skill}
            </div>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}