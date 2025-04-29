'use client';

import React, { useRef } from "react";
import Image from "next/image";
import { useScroll } from "framer-motion";
import { motion } from "framer-motion";

type ProjectProps = {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  link: string;
};

export default function WorkCard({ title, description, tags, imageUrl, link }: ProjectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['-5 5', '6 5'],
  });

  return (
    <div
      className="transition relative lg:min-h-[70vh] 
      md:grid md:grid-cols-[1fr_5fr] lg:grid-cols-[1.5fr_3fr] justify-center justify-items-center 
      align-center my-12 items-center items-start"
    >
      <div 
        className="pt-[6rem] pl-16"
        // style={{
        //   scaleY: scrollYProgress,
        //   opacity: scrollYProgress,
        // }}
      >
        <h2 className="text-[#01861e] mb-4 text-[3rem] leading-[1.2] lg:max-w-3/4">{title}</h2>
        <p className="text-lg">{description}</p>
        {/* <div className="flex flex-wrap mt-2">
          {tags.map((tag, index) => (
            <span key={index} className="text-sm bg-gray-200 rounded-full px-2 py-1 mr-2">
              {tag}
            </span>
          ))}
        </div> */}
      </div>
      <Image
        height={300}
        width={800}
        src={imageUrl}
        alt={title}
        className="z-[-99] h-[300px] w-[300px] md:h-[550px] md:w-[900px] lg:h-[600px] md:w-[1000px] lg:absolute md:right-[-10rem] lg:right-[-5rem] right-4"
      />
    </div>
  );
}