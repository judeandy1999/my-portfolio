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

export const educationData = [
  { 
    school: "Polytechnic University of the Philippines",
    degree: "Bachelor of Science in Computer Science",
    date: "2018 - 2022",
    imageUrl: "/pup-logo.png",
  },
  { 
    school: "STI College Novaliches",
    degree: "Science, Technology, Engineering and Mathematics",
    date: "2016 - 2018",
    imageUrl: "/sti-logo.png",
  },
]

export const experiencesData = [
  {
    title: "Software Developer",
    company: "Full Scale Teams Ph, Inc.",
    location: "Cebu City, Philippines",
    description: `
      Played a key role in developing web application and new features, ensuring accessibility, responsiveness, and cross-browser compatibility using Ember.js, SCSS, and Tailwind CSS. 
      Led the complete redesign of the business website's pricing page and navigation, improving user experience and responsiveness with HubSpot CMS. 
      Successfully completed Full Scale's Fast-Track program, gaining advanced training in software development. 
      Optimized web application performance by more than 50% through strategic code refactoring and performance tuning.
    `,
    date: "August 2022 - Present",
    skills: ["nextjs", "dotnet", "typescript", "react", "emberjs", "tailwind", "redux", "openai", "javascript", "sql"],
    imageUrl: "/fullscale-logo.png",
  },
  {
    title: "Front-End Web Developer",
    company: "Pragtechnologies Corp.",
    location: "Marikina City, Philippines",
    description: `
      Designed and maintained modern front-end interfaces for web applications using Next.js, GraphQL, SQL, and Tailwind CSS. 
      Collaborated with teams to develop and implement new features for web applications, ensuring seamless user experiences. 
      Built reusable components to streamline development and improve code maintainability.
    `,
    date: "April 2022 - August 2022",
    skills: ["nextjs", "typescript", "react", "tailwind", "javascript"],
    imageUrl: "/prag-logo-1.png",
  },
  {
    title: "Web Developer",
    company: "Freelance",
    location: "Quezon City, Philippines",
    description: `
      Created visually appealing and informative websites for crypto projects, focusing on delivering engaging user experiences. 
      Worked closely with clients to understand their needs and translate them into functional and creative web solutions.
    `,
    date: "January 2021 - February 2022",
    skills: ["html", "javascript", "css", "php"],
    imageUrl: "/freelance-logo.png",
  },
] as const;

export const projectsData = [
  {
    title: "ScreenSteps Business Website",
    description:
      "Developed reusable modules and features for the business website using HubSpot CMS. I also led the complete revamp of the pricing page and navigation to ensure responsiveness and cross-browser compatibility.",
    tags: ["HubSpot", "JavaScript", "html", "Css"],
    imageUrl: '/project-3.gif',
    link: "https://www.screensteps.com/",
  },
  {
    title: "Crypto Coin Website",
    description:
      "A website for crypto coin project. I was the only developer and I implemented parallax scrolling and responsive design. I created the website using HTML, CSS and JavaScript.",
    tags: ["Html", "Css", "JavaScript"],
    imageUrl: '/project-2.gif',
    link: "https://jconvencido.github.io/bln/",
  },
  {
    title: "SpotPH",
    description:
      "SpotPH allows user to rate (star rating) and leave comments for local tourist spots in the Philippines. I used PHP and MySQL for the backend and JavaScript for the frontend.",
    tags: ["PHP", "JavaScript", "html", "Css", "SQL"],
    imageUrl: '/project-1.gif',
    link: "",
  },
  
];

export const skillsData = [
  "typescript",
  "dotnet",
  "react",
  "nextjs",
  "tailwind",
  "mongodb",
  "emberjs",
  "redux",
  "framer-motion",
  "sql",
  "git",
  "hubspot",
  "openai",
  "html",
  "css",
  "javascript",
  "php",
] as const;