import React from "react";
import { experiencesData } from "@/lib/data";

export default function ExperienceCards() {
  return (
    <section className="py-0 px-0 xl:px-[8rem]">
      <h2 className="text-3xl font-bold mb-8 text-center">Professional Experience</h2>
      <div className="space-y-8">
        {experiencesData.map((experience, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
          >
            <h3 className="text-2xl font-semibold text-[#01861e]">{experience.title}</h3>
            <p className="text-lg font-medium text-gray-700">{experience.company}</p>
            <p className="text-sm text-gray-500">{experience.location}</p>
            <p className="text-sm text-gray-500 mb-4">{experience.date}</p>
            <p className="text-gray-800">{experience.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}