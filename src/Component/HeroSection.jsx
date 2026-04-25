import React from 'react'
import { Mail, Github, Linkedin } from "lucide-react";
import base from "../assets/base.jpeg";
const HeroSection = () => {
  return (
    <div className='bg-gray-50 text-gray-800 antialiased'>
   <main className="max-w-6xl mx-auto px-6">
         {/* HERO */}
        <section className="grid md:grid-cols-2 gap-8 items-center py-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">I build fast, accessible web apps with React & Node.</h2>
            <p className="mt-4 text-lg text-gray-600">I’m a junior full stack developer focused on building practical, 
              user friendly apps and websites that help businesses grow. I use React, Tailwind, and Node to ship fast.</p>

            <div className="mt-6 flex items-center gap-4">
              <a href="#contact" className="inline-block bg-black text-white px-5 py-2 rounded-lg font-medium shadow">Hire me</a>
              <a href="#projects" className="inline-block border border-gray-200 px-4 py-2 rounded-lg text-sm">See projects</a>
            </div>

            <div className="mt-6 flex items-center gap-3 text-gray-700">
              <a href="https://github.com/momisgood01" aria-label="Github" className="flex items-center gap-2 hover:underline">
                <Github size={18} /> <span className="text-sm">https://github.com/momisgood01</span>
              </a>
              <a href="https://www.linkedin.com/in/raji-sulaimon-501a5838a" aria-label="LinkedIn" className="flex items-center gap-2 hover:underline">
                <Linkedin size={18} /> <span className="text-sm">https://www.linkedin.com/in/raji-sulaimon</span>
              </a>
            </div>
          </div>

          <div className="bg-gradient-to-br from-white to-gray-100 rounded-2xl p-6 shadow-lg">
            <div className="rounded-lg overflow-hidden border-2 h-64 bg-center bg-cover">
              <img src={base} alt="Featured Project" srcset="" />
            </div>
            <div className="mt-4">
              <h3 className="font-semibold">Featured Project</h3>
              <p className="text-sm text-gray-600 mt-2">Quick preview of a recent project. Replace the image and text with your own work.</p>
            </div>
          </div>
        </section>
    </main>
    </div>
  )
}

export default HeroSection