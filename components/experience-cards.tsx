import React from "react";
import { experiencesData } from "@/lib/data";
import Image from "next/image";
import SectionContainer from "./section-container";

export default function ExperienceCards() {
  return (
    <SectionContainer title="Professional Experience">
      <div className="space-y-10">
        {experiencesData.map((experience, index) => (
          <div
            key={index}
            className="dark:bg-gray-900 dark:text-gray-200 border dark:border-[#6da77a] border-gray-200 flex-col rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow flex items-start gap-6 bg-white"
          >
            {/* Logo Section */}
            {experience.imageUrl && (
              <div className="flex-shrink-0 h-30 w-40 mb-4 bg-gray-none dark:bg-[#383e52] rounded-lg p-2">
                <Image
                  src={experience.imageUrl}
                  alt={`${experience.company} logo`}
                  width={180}
                  height={180}
                  className="rounded-lg object-contain"
                />
              </div>
            )}

            {/* Content Section */}
            <div className="flex-1">
              <h3 className="text-2xl font-semibold dark:text-[#6da77a] text-[#01861e]">{experience.company}</h3>
              <p className="dark:text-gray-200 text-lg font-medium text-gray-700">{experience.title}</p>
              <p className="dark:text-gray-400 text-sm text-gray-500">{experience.location}</p>
              <p className="dark:text-gray-400 text-sm text-gray-500 mb-4">{experience.date}</p>
              <p className="dark:text-gray-400 text-gray-800 leading-relaxed mb-4">{experience.description}</p>

              {/* Skills Section */}
              <div className="flex flex-wrap gap-4 mt-4">
                {experience.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="w-8 h-8">
                    <Image
                      src={`/icons/${skill.toLowerCase().replace(/\s+/g, "-")}.svg`}
                      alt={skill}
                      width={20}
                      height={20}
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}