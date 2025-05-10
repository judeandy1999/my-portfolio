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
            className="border border-gray-200 flex-col lg:flex-row rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow flex items-center gap-6 bg-white"
          >
            {/* Logo Section */}
            {experience.imageUrl && (
              <div className="flex-shrink-0 h-20 w-40 lg:h-40">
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
              <h3 className="text-2xl font-semibold text-[#01861e]">{experience.company}</h3>
              <p className="text-lg font-medium text-gray-700">{experience.title}</p>
              <p className="text-sm text-gray-500">{experience.location}</p>
              <p className="text-sm text-gray-500 mb-4">{experience.date}</p>
              <p className="text-gray-800 leading-relaxed">{experience.description}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}