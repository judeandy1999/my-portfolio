'use client';

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link"; // Import Link from Next.js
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
  const isInView = useInView(ref, { once: true, margin: "-100px 0px" }); // Adjust margin to trigger animation closer to the viewport

  return (
    <motion.div
      ref={ref} // Attach the reference to the card
      className="transition relative lg:min-h-[70vh] grid grid-cols-1 xl:grid-cols-[3fr_1.5fr] gap-0 lg:gap-6 justify-center items-center my-12"
      initial={{ opacity: 0, y: 100, scale: 0.9, rotate: -5 }} // Initial state (hidden, below, scaled down, and slightly rotated)
      animate={
        isInView
          ? { opacity: 1, y: 0, scale: 1, rotate: 0 } // Final state (visible, in position, scaled up, and no rotation)
          : {}
      }
      transition={{
        duration: 0.8, // Slightly longer duration for smoothness
        ease: [0.25, 0.8, 0.25, 1], // Custom cubic bezier easing for smooth transitions
        type: "spring", // Spring-based animation for a natural feel
        stiffness: 120, // Adjust stiffness for the spring effect
        damping: 15, // Control the bounce effect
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
          {tags.map((tag, index) => (
            <span
              key={index}
              className="text-sm md:text-base bg-gray-200 rounded-full px-3 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}