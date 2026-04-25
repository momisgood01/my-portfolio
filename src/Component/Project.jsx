import React from 'react'
import { projects } from "../assets/assets.js";
const Project = () => {
   

  return (
    <div className=' bg-gray-50 text-gray-800 antialiased '>
        {/* PROJECTS */}
        <section id="projects" className="py-8 max-w-6xl mx-auto px-6">
          <div className="flex items-baseline justify-between">
            <h3 className="text-xl font-bold">Selected Projects</h3>
            <a href="#" className="text-sm text-gray-600 hover:underline">See all</a>
          </div>

          <div className="mt-7 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p) => (
              <article key={p.id} className="bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition">
                <div className="h-40 rounded-md bg-gray-100 flex items-center justify-center text-gray-400">
                  <img className="w-full h-full object-cover rounded-md shadow" src={p.Image} alt={p.title} srcset="" />
                </div>
                <h4 className="mt-7 font-semibold">{p.title}</h4>
                <p className="text-sm text-gray-600 mt-2">{p.desc}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="text-xs border px-2 py-1 rounded-full">{t}</span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <a href={p.link} className="text-sm text-blue-600 hover:underline">View</a>
                  <a href="#contact" className="text-sm text-gray-600">Request similar</a>
                </div>
              </article>
            ))}
          </div>
        </section>

    </div>
  )
}

export default Project