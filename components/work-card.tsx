'use client';

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link"; // Import Link from Next.js
import { useScroll } from "framer-motion";
import { motion } from "framer-motion";

type ProjectProps = {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  link: string; // Add a link property for redirection
};

export default function WorkCard({ title, description, tags, imageUrl, link }: ProjectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['0 1', '1.13 1'],
  });

  return (
    <Link href={link} target="_blank" passHref> {/* Wrap the card with Link */}
      <motion.div
        ref={ref}
        style={{
          scaleY: scrollYProgress,
          opacity: scrollYProgress,
        }}
        className="cursor-pointer bg-gray-50 transition hover:bg-gray-100 group even:w-[60rem] relative lg:min-h-[40vh] 
        md:grid md:grid-cols-2 md:grid-rows-1 md:max-w-[35rem] md:max-w-[60rem] justify-center justify-items-center 
        align-center py-12 px-12 my-4 rounded-[10px] inset-shadow-2xs shadow-lg"
      >
        <div className="group-even:absolute group-even:ml-[27rem] group-even:top-[2rem]">
          <h2 className="text-[#01861e] mb-4 text-3xl font-bold">{title}</h2>
          <p className="text-lg">{description}</p>
          <div className="flex flex-wrap mt-2">
            {tags.map((tag, index) => (
              <span key={index} className="text-sm bg-gray-200 rounded-full px-2 py-1 mr-2">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <Image
          height={400}
          width={400}
          src={imageUrl}
          alt={title}
          className="h-[300px] w-[300px] lg:h-[400px] lg:w-[400px] group-even:right-[initial] group-even:left-3 group-hover:scale-110 transition md:absolute bottom-0 right-4"
        />
      </motion.div>
    </Link>
  );
}