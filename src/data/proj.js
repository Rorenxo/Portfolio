import artboard1 from '../assets/ps/Artboard 1.png';
import cutting from '../assets/ps/Cutting.jpg';
import firstWork from '../assets/ps/1ST WORK.jpg';
import qeqwe from '../assets/ps/qeqwe.jpg';
import jjsLanding from '../assets/jjs/landing page.jpg';
import jjsLogin from '../assets/jjs/login.jpg';
import jjsMain from '../assets/jjs/main.jpg';
import dekloLanding from '../assets/Deklo/landing.jpg';
import dekloMain from '../assets/Deklo/main.jpg';
import dekloReport from '../assets/Deklo/report.jpg';

export const webProjects = [
  {
    id: 1,
    title: 'JJSTrack',
    category: 'Web Application',
    description:
      'JJS Track is a full-stack order, booking, inventory, staff, invoice, chat, and notification system for JJS Sportswear.',
    tags: ['React', 'Node.js', 'MongoDB'],
    image: jjsLanding,
    images: [jjsLanding, jjsMain, jjsLogin],
    github: 'https://github.com/MarkSilla/JJSTrack.git',
    demo: 'https://user.jjstrack.fit/',
  },
  {
    id: 2,
    title: 'GCEC',
    category: 'Full-Stack Web App',
    description:
      'GCEF is a campus event calendar system designed to help students, organizers, and administrators manage and track school events efficiently',
    tags: ['React', 'Node.js', 'Firebase'],
    image: null,
    github: null,
    demo: null,
  },
  {
    id: 3,
    title: "De'klo",
    category: 'Personal Money Tracking Web App',
    description:
      "De'klo is a personal finance and savings tracker designed to help users manage their money, track transactions, and monitor savings goals through a modern banking-inspired interface.",
    tags: ['React', 'Supabase', 'Tailwind CSS'],
    image: dekloLanding,
    images: [dekloLanding, dekloMain, dekloReport],
    github: 'https://github.com/Rorenxo/DE-KLO.git',
    demo: 'https://de-klo.vercel.app/',
  },
];

export const pubmatDesigns = [
  {
    id: 'pub-1',
    title: 'TechBits Pins',
    category: 'Infographics & Print',
    image: '/tarps.png',
    tools: ['Adobe Photoshop'],
  },
  {
    id: 'pub-2',
    title: "Owen's Inter-Company League",
    category: 'Event Promotional Poster',
    image: artboard1,
    tools: ['Adobe Photoshop'],
  },
  {
    id: 'pub-3',
    title: 'Visual Branding Poster',
    category: 'Branding & Layout',
    image: qeqwe,
    tools: ['Adobe Photoshop'],
  },
];

export const jerseyDesigns = [
  {
    id: 'jersey-1',
    title: 'Katrino Esports Jersey',
    category: 'Esports Apparel Mockup',
    image: firstWork,
    tools: ['Adobe Photoshop'],
  },
  {
    id: 'jersey-2',
    title: 'Autocad Jersey Mockup',
    category: 'Print & Cutting Mockup',
    image: cutting,
    tools: ['Adobe Photoshop'],
  },
];
