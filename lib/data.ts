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
    degree: "Bachelor of Science in Information Technology",
    date: "2018 – 2022",
    imageUrl: "/pup-logo.png",
  },
  {
    school: "STI College Novaliches",
    degree: "Science, Technology, Engineering and Mathematics",
    date: "2016 – 2018",
    imageUrl: "/sti-logo.png",
  },
]

export const experiencesData = [
  {
    title: "Software Developer",
    company: "Full Scale Teams Ph, Inc.",
    location: "Cebu City",
    highlights: [
      "Developed and maintained enterprise-grade applications, including SLYDYN, an automotive SaaS platform, and an internal Time Clock system. Built business-critical features covering campaign management, appointment scheduling, dynamic landing pages, dealer administration, and real-time notifications using Next.js, React, TypeScript, and .NET.",
      "Contributed to application architecture, third-party integrations, analytics implementation, framework upgrades, and performance optimization, achieving a 20% improvement in application performance. Collaborated closely with cross-functional teams throughout the software development lifecycle, from technical planning and implementation to testing, cloud deployment, and production support.",
    ],
    date: "August 2022 - November 2026",
    skills: ["nextjs", "dotnet", "typescript", "react", "emberjs", "tailwind", "hubspot", "javascript", "twilio"],
    imageUrl: "/fullscale-logo.png",
  },
  {
    title: "Web Developer",
    company: "Abrahams Consulting",
    location: "New York",
    highlights: [
      "Design and develop modern, responsive business websites with a focus on user experience, performance, accessibility, and SEO. Responsible for implementing custom layouts, maintaining website functionality, improving content management experiences, and ensuring consistent branding across digital platforms.",
    ],
    date: "April 2026 - Present",
    skills: ["html", "css", "javascript", "wordpress", "vercel"],
    imageUrl: "/abrahams-logo.png",
  },
  {
    title: "Lead Software Developer",
    company: "Vamossy",
    location: "Budapest, Hungary",
    highlights: [
      "Led the end-to-end development of AI-powered business applications using Next.js, TypeScript, Tailwind CSS, Supabase, and SQL. Developed an intelligent task management system featuring automated work evaluation, grading, feedback generation, and performance reporting, alongside an internal article creation platform that streamlined content production and publishing workflows.",
      "Oversaw technical implementation, system integrations, analytics, deployments, and web infrastructure while ensuring scalability, maintainability, and alignment with business objectives.",
    ],
    date: "April 2025 - January 2026",
    skills: ["nextjs", "typescript", "tailwind", "sql", "supabase", "vercel"],
    imageUrl: "/vamossy-logo.png",
  },
  {
    title: "Lead Web Developer",
    company: "Tether Media",
    location: "New York",
    highlights: [
      "Led the development and maintenance of high-performance client websites and web applications using Next.js, Tailwind CSS, Laravel, and Webflow. Integrated third-party services, including Stripe, Tidio, Google Analytics, and Google Search Console, to enhance business functionality and customer engagement.",
      "Managed cloud deployments, CI/CD pipelines, DNS configurations, SSL certificates, and Google Workspace migrations across multiple client environments.",
    ],
    date: "September 2024 - February 2025",
    skills: ["nextjs", "tailwind", "javascript", "wordpress", "vercel", "webflow", "supabase"],
    imageUrl: "/tether-logo.png",
  },
  {
    title: "Freelance Web Developer",
    company: "Self-Employed",
    location: "",
    highlights: [
      "Worked directly with clients to design, develop, and maintain responsive websites and landing pages tailored to their business needs. Managed the complete website development process, from requirements gathering and implementation to revisions, deployment, performance optimization, and ongoing technical support.",
    ],
    date: "2019 - 2022",
    skills: ["html", "css", "javascript", "php"],
    imageUrl: "/freelance-logo.png",
  },
] as const;

export const certificationsData = [
  {
    name: "Data Communication",
    issuer: "Cisco Networking Academy",
    date: "2019",
    detail: "Networking Academy ID: 56881764",
    url: "",
  },
  {
    name: "The Complete 2021 PHP Full Stack Web Developer Bootcamp",
    issuer: "Udemy",
    date: "2022",
    detail: "Credential",
    url: "https://www.udemy.com/certificate/UC-734b1bb1-ea84-45e2-8ee2-55bd3ef4ef07/",
  },
  {
    name: "Certified HubSpot CMS Developer",
    issuer: "HubSpot",
    date: "2023",
    detail: "Certification Code: 697e4cf5585f4f98a7789eeaf03bca05",
    url: "",
  },
] as const;

export const projectsData = [
  {
    title: "SLYDYN",
    description:
      "An automotive SaaS platform that empowers dealerships to manage marketing campaigns, customer engagement, and service appointments. Contributed to the development of campaign management, appointment scheduling, dynamic landing pages, real-time notifications, and dealership administration, supporting complex multi-tenant business workflows.",
    tags: ["nextjs", "react", "typescript", "dotnet", "tailwind", "sql", "twilio", "mui"],
    imageUrl: "/projects/slydyn.jpg",
    link: "https://www.slydyn.com/",
  },
  {
    title: "ScreenSteps",
    description:
      "A knowledge management and digital guidance platform that helps organizations streamline employee training and standard operating procedures. Contributed to product development and website enhancements, including pricing pages, navigation, and user experience improvements.",
    tags: ["hubspot", "typescript", "ruby", "javascript", "html", "css"],
    imageUrl: "/projects/screensteps.jpg",
    link: "https://www.screensteps.com/",
  },
  {
    title: "Oncesung",
    description:
      "A digital platform for creating and gifting personalized songs. Developed core e-commerce functionality, including Stripe payment integration, gift purchasing workflows, and user account management, delivering a seamless experience from purchase to delivery.",
    tags: ["nextjs", "react", "typescript", "tailwind", "supabase", "stripe"],
    imageUrl: "/projects/oncesung.jpg",
    link: "https://www.oncesung.com/",
  },
  {
    title: "Gym U NYC",
    description:
      "A modern fitness website designed to showcase the gym's facilities, services, and membership experience. Developed a responsive digital experience featuring club information, facility galleries, and tour-related functionality.",
    tags: ["webflow"],
    imageUrl: "/projects/gymunyc.jpg",
    link: "https://gymunyc.com/",
  },
  {
    title: "Tether Media",
    description:
      "A digital agency website showcasing creative services and client projects. Led the development of the agency's website and client web solutions, implementing third-party integrations, responsive interfaces, and cloud deployment workflows.",
    tags: ["nextjs", "tailwind", "webflow", "vercel", "laravel"],
    imageUrl: "/projects/tether.jpg",
    link: "https://tether-media.com/",
  },
  {
    title: "Vamossy",
    description:
      "A research-focused digital platform supported by custom AI-powered business applications. Led the development of its website and internal systems, including automated task evaluation, intelligent performance reporting, and streamlined article creation and publishing workflows.",
    tags: ["nextjs", "typescript", "tailwind", "supabase", "sql", "vercel"],
    imageUrl: "/projects/vamossy.jpg",
    link: "https://www.vamossy.com/",
  },
  {
    title: "Abrahams Consulting",
    description:
      "A professional consulting website designed to communicate the company's expertise, services, and business solutions. Developed a modern, responsive digital experience with custom layouts, consistent branding, and structured content pages.",
    tags: ["nextjs", "react", "mui", "vercel", "framer-motion"],
    imageUrl: "/projects/abrahams.jpg",
    link: "https://www.abrahamsconsulting.com/",
  },
  {
    title: "Parallax Center",
    description:
      "A healthcare website designed to provide accessible information about addiction treatment and recovery services. Developed a responsive, user-friendly experience that helps prospective patients explore treatment options and connect with the center.",
    tags: ["wix"],
    imageUrl: "/projects/parallax.jpg",
    link: "https://parallaxcenter.com/",
  },
  {
    title: "Hidden Treasures Childcare",
    description:
      "A childcare website designed to help families discover educational programs, facilities, and enrollment opportunities. Developed responsive content pages and tour request functionality to simplify communication between parents and the childcare center.",
    tags: ["html", "css", "javascript"],
    imageUrl: "/projects/treasures.jpg",
    link: "https://hiddentreasureschildcare.com/",
  },
  {
    title: "Eve Speaks",
    description:
      "A personal brand and professional services website featuring programs, educational content, and booking functionality. Developed a cohesive digital experience that supports audience engagement, content publishing, and service inquiries.",
    tags: ["wordpress"],
    imageUrl: "/projects/evespeaks.jpg",
    link: "https://evespeaks.com/",
  },
  {
    title: "COBWIIT",
    description:
      "A professional website for a consortium focused on government IT contracting. Developed a digital presence that communicates the organization's capabilities, expertise, and business offerings to prospective partners and government clients.",
    tags: ["wix"],
    imageUrl: "/projects/cobwiit.jpg",
    link: "https://www.cobwiit.com/",
  },
  {
    title: "CaloIndex",
    description:
      "An AI-powered nutrition tracking application designed to simplify daily dietary management. Developed personalized nutrition goals, meal logging, and intelligent macronutrient estimation, helping users monitor their nutritional intake and progress.",
    tags: ["nextjs", "react", "typescript", "tailwind", "supabase", "openai"],
    imageUrl: "/projects/caloindex.jpg",
    link: "",
  },
];

export const skillsData = [
  "typescript",
  "dotnet",
  "react",
  "nextjs",
  "tailwind",
  "ruby",
  "mongodb",
  "emberjs",
  "redux",
  "sql",
  "git",
  "hubspot",
  "openai",
  "html",
  "css",
  "javascript",
  "php",
  "wordpress",
  "twilio",
  "supabase",
  "vercel",
  "webflow",
  "mui",
  "laravel",
  "stripe",
  "redis",
  "node",
  "framer-motion",
  "wix",
] as const;

const rasterSkillIcons = new Set(["wordpress", "twilio", "supabase", "vercel", "webflow"]);

export function skillIconSrc(skill: string) {
  const name = skill.toLowerCase().replace(/\s+/g, "-");
  return `/icons/${name}.${rasterSkillIcons.has(name) ? "png" : "svg"}`;
}

const skillLabels: Record<string, string> = {
  typescript: "TypeScript",
  dotnet: ".NET",
  react: "React",
  nextjs: "Next.js",
  tailwind: "Tailwind",
  mongodb: "MongoDB",
  emberjs: "Ember.js",
  redux: "Redux",
  "framer-motion": "Framer Motion",
  sql: "SQL",
  git: "Git",
  hubspot: "HubSpot",
  openai: "OpenAI",
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  php: "PHP",
  wordpress: "WordPress",
  twilio: "Twilio",
  supabase: "Supabase",
  vercel: "Vercel",
  webflow: "Webflow",
  mui: "MUI",
  laravel: "Laravel",
  redis: "Redis",
  node: "Node.js",
  wix: "Wix",
  ruby: "Ruby",
  stripe: "Stripe",
};

export function skillLabel(skill: string) {
  return skillLabels[skill.toLowerCase()] ?? skill;
}