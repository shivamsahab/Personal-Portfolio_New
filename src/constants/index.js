import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "education",
    title: "Education",
  },
  {
    id: "certificates",
    title: "Certificates",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "Frontend Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Problem Solver",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
];

const experiences = [
  {
    title: "Bachelor of Technology - CSE",
    company_name: "Lovely Professional University",
    icon: starbucks,
    iconBg: "#383E56",
    date: "Aug 2023 - 2027",
    points: [
      "Currently pursuing B.Tech in Computer Science and Engineering.",
      "Learning Data Structures & Algorithms, OOPs, Operating System (OS), Networks, Database (DBMS).",
    ],
  },
  {
    title: "Intermediate",
    company_name: "G.D College",
    icon: tesla,
    iconBg: "#E6DEDD",
    date: "Apr 2019 - Mar 2021",
    points: [
      "Completed higher secondary education.",
      "Achieved a percentage of 72.2%.",
    ],
  },
  {
    title: "Matriculation",
    company_name: "R.S.A.S High School",
    icon: shopify,
    iconBg: "#383E56",
    date: "Apr 2018 - Mar 2019",
    points: [
      "Completed secondary education.",
      "Achieved a percentage of 84.2%.",
    ],
  },
];

const certificates = [
  {
    name: "Introduction to Front-End Development",
    issuer: "Coursera",
    date: "Feb 2026",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/97/Coursera-Logo_600x600.svg",
    link: "https://drive.google.com/open?id=1h6FGevW97CAD3W1-VJrN5_9uasu0iR3-&authuser=0",
  },
  {
    name: "Cloud Computing",
    issuer: "NPTEL",
    date: "Sep 2025 - Nov 2025",
    image: "https://upload.wikimedia.org/wikipedia/en/thumb/c/c5/NPTEL_logo.png/220px-NPTEL_logo.png",
    link: "https://drive.google.com/file/d/17PmpddGuvF0IDzE4D2stFkTOlJyPAlix/view",
  },
  {
    name: "Fundamental of Network Communication",
    issuer: "Coursera",
    date: "Oct 2024 - Nov 2024",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/97/Coursera-Logo_600x600.svg",
    link: "https://drive.google.com/file/d/1TKeVW2gSo3ezgP-Zep5_rZkb1rd6Hbek/view",
  },
  {
    name: "Computer Networking",
    issuer: "Coursera",
    date: "Aug 2024 - Oct 2024",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/97/Coursera-Logo_600x600.svg",
    link: "https://drive.google.com/open?id=1r_6-f-YB5LyEPltTdAu3kfSFPYipzt0o&authuser=0",
  },
];

const projects = [
  {
    name: "Personal Portfolio",
    description:
      "Designed and developed a fully responsive personal portfolio website with optimized performance across desktop, tablet, and mobile devices. Implemented modern front-end architecture using React/Next.js and tailwind css.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "css",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: "/portfolio.png",
    source_code_link: "https://github.com/shivamsahab",
  },
  {
    name: "AI-Powered Consumption Tracker",
    description:
      "Created an AI-enhanced water and electricity tracking application allowing users to log consumption, view interactive dashboards, and monitor usage trends. Implemented secure user authentication and dynamic charts.",
    tags: [
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "chartjs",
        color: "green-text-gradient",
      },
      {
        name: "react",
        color: "pink-text-gradient",
      },
    ],
    image: "/tracker.png",
    source_code_link: "https://scw.ai/product/energy-tracker/",
  },
  {
    name: "Forest Wildlife Dashboard",
    description:
      "Developed an interactive dashboard to monitor and visualize wildlife data, enabling real-time tracking of forest biodiversity and environmental patterns. Built responsive UI components using HTML, CSS, and Javascript.",
    tags: [
      {
        name: "html",
        color: "blue-text-gradient",
      },
      {
        name: "css",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
    ],
    image: "/wildlife.png",
    source_code_link: "https://forestdeclaration.org/fresh-look-forest-declaration-dashboard/",
  },
];

export { services, technologies, experiences, certificates, projects };
