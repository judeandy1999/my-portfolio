import React from "react";

export const links = [
  {
    name: "Work",
    hash: "/",
  },
  {
    name: "Resume",
    hash: "/resume",
  },
  {
    name: "Let's Connect",
    hash: "/connect",
  },
] as const;

export const experiencesData = [
  {
    title: "Software Developer",
    company: "Full Scale Teams Ph, inc.",
    location: "Cebu City, Philippines",
    description:
      `Developed web app and app features, ensure accessibility, cross-browser-compatibility and responsiveness using EmberJs, SCSS and Taiwind css 
      Led the complete revamp of Business Website’s pricing page and navigation ensure responsiveness and cross-browser compatibility using HubSpot CMS
      Entered Full Scale's Fast-Track program, I received comprehensive training in software development
      Optimized web application performance by 20% through code refactoring and optimization`,
    icon: React.createElement(''),
    date: "August 2022 - Present",
  },
  {
    title: "Front-End Web Developer",
    company: "Pragtechnologies corp.",
    location: "Marikina City, Philippines",
    description:
      `Develop and maintain modern front-end of websites using Next.js, GraphQl, SQL, and TailwindCss. I worked on creating web app and implementing it's feature. I also develop reusable components `,
    icon: React.createElement(''),
    date: "April 2022 - Augut 2022",
  },
  {
    title: "Web developer",
    company: "Freelance",
    location: "Quezon City, Philippines",
    description:
      `Develop Informative and Creative websites for Crypto Projects`,
    icon: React.createElement(''),
    date: "January 2021 - February 2022",
  },
] as const;

export const projectsData = [
  {
    title: "CorpComment",
    description:
      "I worked as a full-stack developer on this startup project for 2 years. Users can give public feedback to companies.",
    tags: ["React", "Next.js", "MongoDB", "Tailwind", "Prisma"],
    imageUrl: 'corpcommentImg',
  },
  {
    title: "rmtDev",
    description:
      "Job board for remote developer jobs. I was the front-end developer. It has features like filtering, sorting and pagination.",
    tags: ["React", "TypeScript", "Next.js", "Tailwind", "Redux"],
    imageUrl: 'rmtdevImg',
  },
  {
    title: "Word Analytics",
    description:
      "A public web app for quick analytics on text. It shows word count, character count and social media post limits.",
    tags: ["React", "Next.js", "SQL", "Tailwind", "Framer"],
    imageUrl: 'wordanalyticsImg',
  },
] as const;

export const skillsData = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Git",
  "Tailwind",
  "Redux",
  "Framer Motion",
] as const;