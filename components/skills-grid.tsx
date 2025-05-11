import React from "react";
import Image from "next/image";
import { skillsData } from "@/lib/data";
import SectionContainer from "./section-container";

export default function SkillsGrid() {
  return (
    <SectionContainer title="Skills">
      <div className="grid grid-cols-5 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-8 gap-2 dark:gap-4">
        {skillsData.map((skill, index) => (
          <div
            key={index}
            className="relative group flex flex-col items-center justify-center text-center gap-2"
          >
            {/* Skill Icon with Hover Animation */}
            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-transparent dark:bg-[#383e52] transform transition-transform duration-300 group-hover:scale-110">
              <Image
                src={`/icons/${skill.toLowerCase().replace(/\s+/g, "-")}.svg`}
                alt={skill}
                width={34}
                height={34}
                className="object-contain"
              />
            </div>

            {/* Tooltip */}
            <div className="absolute top-[-2.5rem] left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white text-xs rounded-md px-2 py-1">
              {skill}
            </div>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}