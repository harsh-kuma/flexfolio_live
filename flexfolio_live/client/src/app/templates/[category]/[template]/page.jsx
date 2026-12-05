"use client";

import TemplateNotFound from "@/components/portfolio/TemplateNotFound";
import { usePortfolioGuard } from "@/hooks/usePortfolioGuard";
import { templates } from "@/lib/templates";
import { Monitor, Smartphone, Tablet } from "lucide-react";
import Image from "next/image";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

//  Dummy Data
export const dummyData = {
  fullName: "Alex Carter",
  title: "Senior Full Stack Developer",
  bio: `Full Stack Developer with 4+ years of experience building scalable and high-performance web applications using the MERN stack. Passionate about clean code, modern UI, and future-ready solutions.`,
  about: `I’m a Full Stack Developer who enjoys building modern, scalable, and user-focused web applications. Over the years, I’ve worked on a variety of projects ranging from dynamic frontend interfaces to complex backend systems, always aiming to deliver smooth performance and clean user experiences.

My primary expertise lies in the MERN stack, where I build responsive frontend applications with React and develop powerful backend services using Node.js, Express, and MongoDB. Beyond web development, I’m deeply interested in system design, DevOps practices, and AI integrations that help create smarter and more efficient applications.`,

  image: {
    url: "https://res.cloudinary.com/dr38wac7n/image/upload/v1778401266/flexfolio/wdjs1gdw66a7sqzewjr6.png",
  },

  email: "alex@flexfolio.online",
  phone: "+91 XXXXXXXXXX",
  location: "Jaipur, India",

  github: "https://github.com",
  linkedin: "https://linkedin.com",
  resume: "#",

  skills: [
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "MongoDB",
    "Redux",
    "Tailwind CSS",
    "TypeScript",
    "GraphQL",
    "Docker",
    "AWS",
    "Git",
    "REST API"
  ],

  projects: [
    {
      title: "Enterprise E-Commerce Platform",
      description: `Designed and developed a scalable e-commerce platform supporting thousands of daily users. 
Implemented secure authentication, dynamic product management, real-time cart system, and integrated payment gateways. 
Optimized performance using lazy loading, caching strategies, and API optimization, resulting in a 40% faster load time.`,
      year: "2025",
      skills: ["React", "Redux", "Node.js", "MongoDB", "Stripe"],
      github: "https://github.com",
      live: "https://flexfolio.online"
    },
    {
      title: "Portfolio Builder SaaS",
      description: `Built a SaaS platform enabling users to create and deploy professional portfolios with customizable templates (like Wix). 
Developed a dynamic template engine, live preview system, and real-time editing features. 
Integrated authentication, database persistence, and deployment pipeline for instant portfolio publishing.`,
      year: "2025",
      skills: ["Next.js", "Tailwind", "Express", "MongoDB"],
      github: "https://github.com",
      live: "https://flexfolio.online"
    },
    {
      title: "Real-Time Chat Application",
      description: `Developed a real-time messaging app with WebSocket integration, supporting one-to-one and group chats.`,
      year: "2024",
      skills: ["React", "Node.js", "Socket.io"],
      github: "https://github.com",
      live: "https://flexfolio.online"
    }
  ],

  experience: [
    {
      role: "Frontend Developer Intern",
      company: "Amazon",
      companyDomain: "amazon.com",
      companyLogo: "https://img.logo.dev/amazon.com?token=pk_BxQc27sjQO-zNmnI6_yF7Q",
      startDate: "2024-01-01",
      endDate: "2024-06-01",
      current: false,
      description: `Worked on large-scale internal dashboards used by operations teams. 
Built reusable UI components using React and improved performance by optimizing rendering and reducing bundle size. 
Collaborated with backend teams to integrate APIs and enhance data visualization features. 
Contributed to improving user experience, reducing load time by 30%.`
    },
    {
      role: "Full Stack Developer",
      company: "Flipkart",
      companyDomain: "flipkart.com",
      companyLogo: "https://img.logo.dev/flipkart.com?token=pk_BxQc27sjQO-zNmnI6_yF7Q",
      startDate: "2024-07-01",
      endDate: "",
      current: true,
      description: `Leading development of scalable full-stack applications using MERN stack. 
Designed RESTful APIs, implemented authentication systems, and optimized database queries for high performance. 
Worked on production systems handling large traffic, ensuring reliability and scalability. 
Collaborated with cross-functional teams to deliver high-quality features and improve overall system architecture.`
    }
  ],

  certificates: [
    {
      title: "Full Stack Web Development",
      issuer: "Coursera",
      issueDate: "2025",
      credentialUrl: "",
      image: ""
    },
    {
      title: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
      issueDate: "2025",
      credentialUrl: "",
      image: ""
    },
    {
      title: "Google UX Design Professional Certificate",
      issuer: "Google",
      issueDate: "2024",
      credentialUrl: "",
      image: ""
    },
  ]
};


// export const designerStaticData = {
//   image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800",
//   resume: {
//     url: "https://example.com/resume.pdf",
//   },

//   fullName: "Sophia Williams",
//   email: "sophia.williams@example.com",
//   phone: "+1 415 555 0198",
//   location: "New York, USA",

//   title: "Senior UI/UX & Product Designer",

//   bio: "I transform complex ideas into simple, beautiful and meaningful digital experiences. Passionate about creating products that people love to use.",

//   about: "I'm Sophia, an independent UI/UX and Product Designer with 6+ years of experience creating digital products.\n\nI believe great design is not just about aesthetics. It's about understanding people, solving real problems and creating experiences that feel effortless.\n\nFrom early research and wireframes to polished interfaces and interactive prototypes, I enjoy every stage of the design process.",

//   specialization: [
//     "UI Design",
//     "UX Research",
//     "Product Design",
//     "Mobile App Design",
//     "Web Design",
//     "Design Systems",
//     "Prototyping",
//   ],

//   skills: [
//     "Wireframing",
//     "User Research",
//     "Interaction Design",
//     "Visual Design",
//     "Usability Testing",
//     "Responsive Design",
//     "Design Thinking",
//   ],

//   designTools: [
//     "Figma",
//     "Adobe Photoshop",
//     "Adobe Illustrator",
//     "Adobe XD",
//     "Framer",
//     "Webflow",
//     "Miro",
//     "Notion",
//   ],

//   linkedin: "https://linkedin.com",
//   behance: "https://behance.net",
//   dribbble: "https://dribbble.com",
//   figma: "https://figma.com",
//   website: "https://example.com",

//   projects: [
//     {
//       title: "Finora Banking Experience",
//       category: "Mobile App",
//       year: "2026",
//       role: "Lead Product Designer",
//       client: "Finora",
//       description: "A modern digital banking experience designed to make personal finance simple, transparent and accessible.",
//       problem: "Traditional banking apps have complicated navigation and make it difficult for users to understand their spending habits.",
//       solution: "Created a simplified banking experience with intuitive navigation, financial insights and personalized dashboards.",
//       process: "User research, competitor analysis, user journeys, wireframes, high-fidelity UI, prototyping and usability testing.",
//       tools: ["Figma", "FigJam", "Illustrator"],
//       image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1200",
//       figmaLink: "https://figma.com",
//       live: "https://example.com",
//       behanceLink: "https://behance.net",
//     },
//     {
//       title: "Nexa E-commerce Platform",
//       category: "Website Design",
//       year: "2025",
//       role: "UI/UX Designer",
//       client: "Nexa Studio",
//       description: "An elegant online shopping platform focused on product discovery and a seamless checkout experience.",
//       problem: "Users struggled to discover products and complete purchases because of cluttered layouts.",
//       solution: "Designed a clean product discovery experience with smart filters, simplified navigation and an improved checkout.",
//       process: "Research, information architecture, wireframes, visual exploration, responsive design and prototyping.",
//       tools: ["Figma", "Photoshop", "Miro"],
//       image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200",
//       figmaLink: "https://figma.com",
//       live: "https://example.com",
//       behanceLink: "https://behance.net",
//     },
//     {
//       title: "Wellness Mobile App",
//       category: "UI Design",
//       year: "2025",
//       role: "Product Designer",
//       client: "Wellness Co.",
//       description: "A wellness application that helps people build healthier routines through personalized experiences.",
//       problem: "Users found it difficult to maintain consistency with their daily wellness goals.",
//       solution: "Designed personalized progress dashboards, daily reminders and simple activity tracking.",
//       process: "User interviews, journey mapping, wireframing, UI design and interactive prototyping.",
//       tools: ["Figma", "After Effects"],
//       image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9?w=1200",
//       figmaLink: "https://figma.com",
//       live: "https://example.com",
//       behanceLink: "https://behance.net",
//     },
//     {
//       title: "Creative Agency Dashboard",
//       category: "Dashboard",
//       year: "2024",
//       role: "UI Designer",
//       client: "Creative Labs",
//       description: "A powerful dashboard concept for creative teams to organize projects and monitor performance.",
//       problem: "Creative teams needed a central place to manage tasks and track project progress.",
//       solution: "Designed a minimal dashboard with clear data visualization and collaborative project management.",
//       process: "Discovery, user flows, wireframes, design system and interactive prototypes.",
//       tools: ["Figma", "Illustrator"],
//       image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200",
//       figmaLink: "https://figma.com",
//       live: "https://example.com",
//       behanceLink: "https://behance.net",
//     },
//   ],

//   experience: [
//     {
//       company: "PixelCraft Studio",
//       role: "Senior UI/UX Designer",
//       jobType: "Full-time",
//       startDate: "2024-01-01",
//       endDate: "",
//       current: true,
//       description: "Leading product design initiatives and building scalable design systems.\nCollaborating with developers and product managers to deliver high-quality digital experiences.",
//       skills: ["Figma", "Product Design", "Prototyping"],
//     },
//     {
//       company: "Creative Minds Agency",
//       role: "UI/UX Designer",
//       jobType: "Full-time",
//       startDate: "2021-06-01",
//       endDate: "2023-12-01",
//       current: false,
//       description: "Designed websites and mobile applications for clients across different industries.\nConducted usability testing and improved user journeys.",
//       skills: ["Wireframing", "UI Design", "UX Research"],
//     },
//   ],

//   education: [
//     {
//       degree: "Master of Design (M.Des)",
//       institution: "Parsons School of Design",
//       startDate: "2019-08-01",
//       endDate: "2021-05-01",
//       description: "Specialization in Interaction and Digital Product Design.",
//     },
//     {
//       degree: "Bachelor of Fine Arts",
//       institution: "School of Visual Arts",
//       startDate: "2015-08-01",
//       endDate: "2019-05-01",
//       description: "Focus on Visual Communication and Graphic Design.",
//     },
//   ],

//   certificates: [
//     {
//       title: "Google UX Design Professional Certificate",
//       issuer: "Google",
//       issueDate: "2023-05-01",
//       credentialUrl: "https://coursera.org",
//       image: "",
//     },
//     {
//       title: "Advanced UI/UX Design",
//       issuer: "Interaction Design Foundation",
//       issueDate: "2024-03-01",
//       credentialUrl: "https://example.com",
//       image: "",
//     },
//   ],

//   testimonials: [
//     {
//       name: "James Anderson",
//       position: "Product Manager",
//       company: "Finora",
//       message: "Sophia has an incredible ability to turn complicated product requirements into intuitive user experiences. Her attention to detail and creative thinking made a huge difference to our product.",
//       image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300",
//     },
//     {
//       name: "Emily Johnson",
//       position: "Creative Director",
//       company: "PixelCraft Studio",
//       message: "Working with Sophia was an amazing experience. She combines beautiful visual design with a deep understanding of user behavior.",
//       image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300",
//     },
//   ],
// };


export default function TemplatePreview() {
  const { checkPortfolioAccess } = usePortfolioGuard();
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();

  const isIframe = searchParams.get("view") === "true";

  const key = `${params.category}~${params.template}`;
  const template = templates[key];

  if (!template) return <TemplateNotFound />;

  const Template = template.component;

  //  iframe render
  if (isIframe) {
    return <Template data={dummyData} working={false} />;
  }

  //  device state
  const [device, setDevice] = useState("desktop");

  const deviceConfig = {
    mobile: 375,
    tablet: 768,
    desktop: 1200
  };

  const width = deviceConfig[device];

  const deviceBtn = (type, Icon) => (
    <button
      onClick={() => setDevice(type)}
      className={`p-2 rounded-lg transition ${device === type
        ? "bg-black text-white"
        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
        }`}
    >
      <Icon size={18} />
    </button>
  );

  const handleUseTemplate = (key) => {
    if (!checkPortfolioAccess()) {
      return;
    }
    router.push(`/dashboard/builder?template=${key}`);
  };

  return (
    <div className="min-h-dvh bg-gray-100 flex flex-col">

      {/* HEADER */}
      <div className="flex items-center justify-between px-4 md:px-8 py-3 bg-white shadow sticky top-0 z-50">
        <div
          onClick={() => router.push("/")}
          className="cursor-pointer flex items-center"
        >
          <Image
            src="https://res.cloudinary.com/dr38wac7n/image/upload/v1781678227/flexfolio-full_xkooln.png"
            alt="FlexFolio"
            width={100}
            height={40}
            priority
            className="object-contain"
          />
        </div>

        <div className="hidden md:flex items-center gap-2">
          {deviceBtn("desktop", Monitor)}
          {deviceBtn("tablet", Tablet)}
          {deviceBtn("mobile", Smartphone)}
        </div>

        <button
          onClick={() => handleUseTemplate(key)}
          className="bg-black text-white px-4 py-2 rounded-lg text-sm hover:opacity-90 transition"
        >
          Use Template
        </button>
      </div>

      {/* PREVIEW */}
      <div className="flex-1 flex justify-center mt-4">
        <div style={{ width, maxWidth: "100%" }}>
          <iframe
            title="Template Preview"
            src={`/templates/${params.category}/${params.template}?view=true`}
            className="w-full border-0"
            style={{ height: "calc(100vh - 80px)" }}
          />
        </div>
      </div>
    </div>
  );
}