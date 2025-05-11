import React from "react";
import { educationData } from "@/lib/data";
import Image from "next/image";
import SectionContainer from "./section-container";

export default function EducationCards() {
  return (
    <SectionContainer title="Education">
      <div className="grid grid-cols-1 gap-8">
        {educationData.map((education, index) => (
          <div
            key={index}
            className="flex border flex-col md:flex-row dark:border-[#6da77a] border-gray-200 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow gap-4 items-start"
          >
            <Image
              src={education.imageUrl}
              alt={education.school}
              width={84}
              height={84}
              className="object-contain"
              loading="lazy"
            />
            <div>
              <h3 className="text-2xl font-semibold text-[#01861e]">{education.school}</h3>
              <p className="text-lg font-medium dark:text-gray-200 text-gray-700">{education.degree}</p>
              <p className="text-sm dark:text-gray-400 text-gray-500">{education.date}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}