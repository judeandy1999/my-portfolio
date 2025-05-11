'use client';

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

type ProjectProps = {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  link: string;
};

export default function WorkCard({ title, description, tags, imageUrl, link }: ProjectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-250px 0px" });

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: { opacity: 1, y: 0, scale: 1 },
  };

  return (
    <motion.div
      ref={ref}
      className="transition relative lg:min-h-[70vh] grid grid-cols-1 xl:grid-cols-[3fr_1.5fr] gap-0 lg:gap-6 justify-center items-center my-12"
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{
        type: "spring",
        stiffness: 80,
        damping: 20,
        duration: 0.4,
      }}
    >
      {/* Image Section */}
      <Link href={link} passHref>
        <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] cursor-pointer">
          <Image
            src={imageUrl}
            alt={title}
            layout="fill"
            objectFit="contain"
            className="rounded-lg"
            loading="lazy"
          />
        </div>
      </Link>
      {/* Content Section */}
      <div className="px-6 md:px-8 lg:px-4">
        <h2 className="dark:text-[#6da77a] text-[#01861e] mb-4 text-2xl md:text-3xl lg:text-[3rem] leading-[1.2] lg:max-w-3/4">
          {title}
        </h2>
        <p className="text-base md:text-lg text-gray-700 dark:text-gray-200">{description}</p>
        <div className="flex flex-wrap mt-4 gap-2">
          <div className="flex flex-wrap gap-4 mt-4">
            {tags.map((tag, index) => (
              <div key={index} className="w-8 h-8">
                <Image
                  src={`/icons/${tag.toLowerCase().replace(/\s+/g, "-")}.svg`}
                  alt={tag}
                  width={20}
                  height={20}
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}