import React from "react";
import { Mail, Github, Linkedin } from "lucide-react";



export default function Footer() {

  return (
    <div className="bg-gray-50  pt-12 antialiased">
      <footer className="border-t border-gray-300 py-6">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <p className="text-sm text-gray-600">© {new Date().getFullYear()} Raji Sulaimon. Built with React + Tailwind.</p>
          <div className="flex items-center gap-4 text-gray-700">
            <a href="https://github.com/momisgood01" aria-label="Github"><Github size={18} /></a>
            <a href="https://www.linkedin.com/in/raji-sulaimon-7b2b2b1b2/" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a href="mailto:momisgood99@gmail.com" aria-label="Email"><Mail size={18} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
