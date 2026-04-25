   import base from "./base.jpeg";
   import afica from "./afica.png";
   import blog from "./blog.png";
   
   export const projects = [

    {
      id: 1,
      title: "Landing Page ",
      desc: "Nice landing page for figma design challenge ",
      tech: ["React", "Bootstrap"],
      Image: afica,
      link: "https://figma-seven-inky.vercel.app/",
    },
    
    {
      id: 2,
      title: "Blog Admin Dashboard Starter",
      desc: "Full-stack React + Node app with auth, roles, and realtime updates for managing blog content.",
      tech: ["React", "Node.js", "Tailwind", "MongoDB"],
      Image: blog,
      link: "https://quick-blog-frontend-pi.vercel.app",
    },
    
    
    {
      id: 3,
      title: "Landing Page for Local Business",
      desc: "Fast, responsive landing page with SEO and conversion-focused layout.",
      tech: ["React", "Bootstrap", ],
      Image: base,
      link: "https://m-base.onrender.com",
    }
    
  ]


  export const experiences = [
 
  {
    id: 1,
    role: "Junior Developer",
    company: "Startup Project",
    period: "2024 – 2025",
    desc: "Collaborated with a small team to build and maintain web applications.",
    tech: ["JavaScript", "MongoDB"]
  },
  {
    id: 2,
    role: "Junior Developer (Freelance)",
    company: "Self employed",
    period: "2024 – 2025",
    desc: "Developed websites for clients, focusing on performance, responsiveness, and clean UI.",
    tech: ["HTML", "CSS", "Node.js"]
  }
]
