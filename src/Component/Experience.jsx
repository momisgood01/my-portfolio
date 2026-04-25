import React from 'react'
import { experiences } from "../assets/assets.js";



const Experience = () => {
  return (
    <div className='bg-gray-50 text-gray-800 antialiased'>
      
      {/* EXPERIENCE */}
      <section id="experience" className="py-8 max-w-6xl mx-auto px-6">
        
        <div className="flex items-baseline justify-between">
          <h3 className="text-xl font-bold">Experience</h3>
        </div>

        <div className="mt-7 space-y-6">
          {experiences.map((exp) => (
            <article 
              key={exp.id} 
              className="bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h4 className="font-semibold">{exp.role}</h4>
                <span className="text-sm text-gray-500">{exp.period}</span>
              </div>

              <p className="text-sm text-gray-600 mt-1">{exp.company}</p>

              <p className="text-sm text-gray-600 mt-3">
                {exp.desc}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {exp.tech.map((t) => (
                  <span 
                    key={t} 
                    className="text-xs border px-2 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

      </section>
    </div>
  )
}

export default Experience