import { link } from "fs";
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
    title: "ScreenSteps Business Website",
    description:
      "Developed reusable modules and features for the business website using HubSpot CMS. I also led the complete revamp of the pricing page and navigation to ensure responsiveness and cross-browser compatibility.",
    tags: ["HubSpot", "JavaScript", "HubL", "Css"],
    imageUrl: '/jac-project-3.gif',
    link: "https://www.screensteps.com/",
  },
  {
    title: "Crypto Coin Website",
    description:
      "A website for crypto coin project. I was the only developer and I implemented parallax scrolling and responsive design. I created the website using HTML, CSS and JavaScript.",
    tags: ["Html", "Css", "JavaScript"],
    imageUrl: '/jac-project-2.gif',
    link: "https://jconvencido.github.io/bln/",
  },
  {
    title: "SpotPH",
    description:
      "SpotPH allows user to rate (star rating) and leave comments for local tourist spots in the Philippines. I used PHP and MySQL for the backend and JavaScript for the frontend.",
    tags: ["PHP", "JavaScript", "Css", "SQL"],
    imageUrl: '/jac-project-1.gif',
    link: "https://jconvencido.github.io/bln/",
  },
  
];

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