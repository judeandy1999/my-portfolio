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
  const ref = useRef<HTMLDivElement>(null); // Create a reference for the card
  const isInView = useInView(ref, { once: true, margin: "-250px 0px" }); // Trigger animation when in view

  // Animation Variants
  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 }, // Start below, slightly smaller, and invisible
    visible: { opacity: 1, y: 0, scale: 1 }, // End in position, fully visible, and normal size
  };

  return (
    <motion.div
      ref={ref} // Attach the reference to the card
      className="transition relative lg:min-h-[70vh] grid grid-cols-1 xl:grid-cols-[3fr_1.5fr] gap-0 lg:gap-6 justify-center items-center my-12"
      variants={cardVariants} // Use animation variants
      initial="hidden" // Initial animation state
      animate={isInView ? "visible" : "hidden"} // Animate to visible when in view
      transition={{
        type: "spring", // Use spring-based animation
        stiffness: 80, // Adjust stiffness for smoothness
        damping: 20, // Control the bounce effect
        duration: 0.8, // Optional: Set a duration for the animation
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
          />
        </div>
      </Link>
      {/* Content Section */}
      <div className="px-6 md:px-8 lg:px-4">
        <h2 className="text-[#01861e] mb-4 text-2xl md:text-3xl lg:text-[3rem] leading-[1.2] lg:max-w-3/4">
          {title}
        </h2>
        <p className="text-base md:text-lg text-gray-700">{description}</p>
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