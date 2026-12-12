import React from "react";
import { certificationsData } from "@/lib/data";
import SectionContainer from "./section-container";

export default function CertificationCards() {
  return (
    <SectionContainer title="Certifications">
      <div className="grid grid-cols-1 gap-8">
        {certificationsData.map((certification) => (
          <div
            key={certification.name}
            className="flex border flex-col dark:border-[#6da77a] border-gray-200 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow gap-1"
          >
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1">
              <h3 className="text-2xl font-semibold text-[#01861e]">{certification.name}</h3>
              <p className="text-sm dark:text-gray-400 text-gray-500">{certification.date}</p>
            </div>
            <p className="text-lg font-medium dark:text-gray-200 text-gray-700">{certification.issuer}</p>
            {certification.url ? (
              <a
                href={certification.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm dark:text-[#6da77a] text-[#01861e] underline break-all"
              >
                {certification.url}
              </a>
            ) : (
              <p className="text-sm dark:text-gray-400 text-gray-500">{certification.detail}</p>
            )}
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}
