import firstWork from '../assets/ps/1ST WORK.jpg';
import artboard1 from '../assets/ps/Artboard 1.png';
import artboard2 from '../assets/ps/Artboard 2.png';
import cutting from '../assets/ps/Cutting.jpg';
import qeqwe from '../assets/ps/qeqwe.jpg';

export const webProjects = [
  {
    id: 1,
    title: "IT Equipment Management System",
    category: "Full-Stack Web App",
    description: "A web-based inventory and technical dispatch platform for managing hardware assets and servicing records.",
    tags: ["React", "Tailwind CSS", "PHP", "MySQL"],
    image: null,
    github: null,
    demo: null
  },
  {
    id: 2,
    title: "Client Service Scheduling Portal",
    category: "Front-End Interface",
    description: "A responsive appointment booking interface designed for remote services, featuring dynamic forms and calendar views.",
    tags: ["React", "JavaScript", "Tailwind CSS"],
    image: null,
    github: null,
    demo: null
  },
  {
    id: 3,
    title: "E-Commerce Graphic Asset Store",
    category: "Storefront Prototype",
    description: "A digital storefront prototype built to display visual assets, digital downloads, and custom merchandise packages.",
    tags: ["HTML", "CSS", "JavaScript", "PHP"],
    image: null,
    github: null,
    demo: null
  }
];

export const graphicDesignProjects = [
  {
    id: 1,
    title: "TechBits Pins",
    category: "Infographics & Print",
    image: "/tarps.png",
    tools: ["Adobe Photoshop"]
  },
  {
    id: 2,
    title: "Artboard Series (Front & Back)",
    category: "Creative Artwork & Mockup",
    image: artboard1,
    images: [artboard1, artboard2],
    isStacked: true,
    tools: ["Adobe Photoshop", "Illustrator"]
  },
  {
    id: 3,
    title: "Promotional Banner Design",
    category: "Advertising & Layout",
    image: firstWork,
    tools: ["Adobe Photoshop"]
  },
  {
    id: 4,
    title: "Print & Cutting Mockup",
    category: "Print Design",
    image: cutting,
    tools: ["Adobe Photoshop"]
  },
  {
    id: 5,
    title: "Visual Branding Poster",
    category: "Branding & Print",
    image: qeqwe,
    tools: ["Adobe Photoshop"]
  }
];
