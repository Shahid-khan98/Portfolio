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
  markspace,
  tcs,
  aws,
  carrent,
  sumz,
  bits,
  nds,
  jiit,
  clothai,
  threejs,
  cognizant,
  edureka,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  // {
  //   id: "certificates",
  //   title: "Certificates",
  // },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "education",
    title: "Education",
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
    title: "ReactJS Developer",
    icon: mobile,
  },
  {
    title: "NodeJS Developer",
    icon: backend,
  },
  {
    title: "NextJS Developer",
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
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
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
    title: "Frontend Developer",
    company_name: "Tata Consultancy Services",
    icon: tcs,
    iconBg: "#383E56",
    date: "Feb 2022 - Present",
    points: ["Engineered a document-based search engine handling 100M+ documents, improving scalability and reducing page load times by ~35%, while ensuring SEO-friendly UI performance."],
  },
  {
    // title: "Frontend Developer",
    // company_name: "Tata Consultancy Services",
    icon: tcs,
    iconBg: "#383E56",
    // date: "Feb 2022 - Present",
    points: ["Designed and deployed custom APIs on AWS OpenSearch, optimizing enterprise-level search and cutting data retrieval latency by 40%."],
  },
  {
    // title: "Frontend Developer",
    // company_name: "Tata Consultancy Services",
    icon: tcs,
    iconBg: "#383E56",
    // date: "Feb 2022 - Present",
    points: ["Built Typeahead (autocomplete) components with personalized recent searches, increasing search efficiency by 50% and boosting user engagement by 20%."],
  },
  {
    // title: "Frontend Developer",
    // company_name: "Tata Consultancy Services",
    icon: tcs,
    iconBg: "#383E56",
    // date: "Feb 2022 - Present",
    points: ["Secured backend APIs and sensitive data with Azure AD Groups and MSAL (OAuth SSO), achieving 100% compliance with enterprise security standards."],
  },
  {
    // title: "Frontend Developer",
    // company_name: "Tata Consultancy Services",
    icon: tcs,
    iconBg: "#383E56",
    // date: "Feb 2022 - Present",
    points: ["Automated Azure Cosmos DB workflows using configurable scripts, reducing manual data promotion effort by 70% across Dev, QA, and Prod environments."],
  },
  {
    // title: "Frontend Developer",
    // company_name: "Tata Consultancy Services",
    icon: tcs,
    iconBg: "#383E56",
    // date: "Feb 2022 - Present",
    points: ["Implemented scalable file storage using AWS S3 with automated uploads and optimized access management, lowering file delivery latency by 30%."],
  },
  {
    // title: "Frontend Developer",
    // company_name: "Tata Consultancy Services",
    icon: tcs,
    iconBg: "#383E56",
    // date: "Feb 2022 - Present",
    points: ["Integrated CI/CD pipelines (Webpack, GitHub Actions) to automate builds, testing, and deployments, reducing release cycles from 2 weeks to 3 days."],
  },
  {
    // title: "Frontend Developer",
    // company_name: "Tata Consultancy Services",
    icon: tcs,
    iconBg: "#383E56",
    // date: "Feb 2022 - Present",
    points: ["Delivered responsive, modular UI with React.js, TypeScript, MUI, and Bootstrap, ensuring WCAG accessibility compliance and supporting 100% cross-device compatibility."],
  },
  {
    // title: "Frontend Developer",
    // company_name: "Tata Consultancy Services",
    icon: tcs,
    iconBg: "#383E56",
    // date: "Feb 2022 - Present",
    points: ["Collaborated in Agile teams, driving sprint planning, code reviews, and feature demos, contributing to 95% on-time delivery of high-quality features."],
  },
  
];

const educations = [
  {
    title: "12th - PCM",
    organization_name: "Motherland Public School Shamli",
    icon: nds,
    iconBg: "#383E56",
    date: "2018",
  },
   {
    title: "Bachelor of Computer Application",
    organization_name: "Silver Bells Institute for Higher Education, Shamli",
    icon: bits,
    iconBg: "#383E56",
    date: "2021",
  },
  {
    title: "Master of Computer Application",
    organization_name: "Jamia Hamdard, New Delhi",
    icon: jiit,
    iconBg: "#E6DEDD",
    date: "2024-2026 (Pursuing)",
  },
 
];

const certificates = [
  {
    title: "AWS Solution Architech - Associate",
    certification_authority: "Amazon Web Services",
    icon: aws,
    iconBg: "#E6DEDD",
    link: "https://www.credly.com/badges/4b835478-a9bd-407f-b6f2-0fc613747f97/public_url",
    date: "10 Sep 2023",
  },
  {
    title: "AWS Developer - Associate",
    certification_authority: "Amazon Web Services",
    icon: aws,
    iconBg: "#E6DEDD",
    link: "https://www.credly.com/badges/72357674-273a-4fb5-8732-07db40df301a",
    date: "29 Sep 2024",
  },
  {
    title: "AWS Cloud Practioner ",
    certification_authority: "Amazon Web Services",
    icon: aws,
    iconBg: "#383E56",
    link: "https://www.credly.com/badges/272ea6a5-7510-445e-bdf0-5634eb470f0c/public_url",
    date: "13 May 2023",
  },

  {
    title: "NodeJS Certified Developer",
    certification_authority: "Edureka",
    icon: edureka,
    iconBg: "#383E56",
    date: "20 Nov 2023",
    link: "https://www.edureka.co/my-certificate/2e94220b2fbcd032e0c25b871a3cdc61",
  },
];

const projects = [
  {
    name: "Blogging App",
    description:
      "BlogZee is a blogging platform I created using React, Node.js, and Tailwind CSS. It's designed to help tech enthusiasts share their knowledge and experiences with others.",
    tags: [
      {
        name: "reactJS",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
      {
        name: "nodeJS",
        color: "blue-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://blogzee.onrender.com/",
  },
  {
    name: "CLOTH AI",
    description:
      "I built a web tool that lets users create custom t-shirt designs using AI and 3D visualization. It combines React, Tailwind CSS, and Three.js for a user-friendly experience.",
    tags: [
      {
        name: "reactJS",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
      {
        name: "threeJS",
        color: "blue-text-gradient",
      },
    ],
    image: clothai,
    source_code_link:
      "https://65f30e3104fec77991840c7a--thunderous-taffy-c74bf5.netlify.app/",
  },
  {
    name: "SumZee",
    description:
      "I created a tool that summarizes website content using NLP. It extracts key points and details from any URL.",
    tags: [
      {
        name: "reactJS",
        color: "blue-text-gradient",
      },
      {
        name: "tailWindCSS",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
    ],
    image: sumz,
    source_code_link:
      "https://65c2fa87bf32622a0802bfbc--chic-lolly-5e2aa6.netlify.app/",
  },
];

export {
  services,
  technologies,
  experiences,
  projects,
  certificates,
  educations,
};
