import React from 'react'

const SkillsSection = () => {
  return (
    <div className=' bg-gray-50 text-gray-800 antialiased'>
        {/* SKILLS */}
        <section id="skills" className="py-8 max-w-6xl mx-auto px-6">
          <h3 className="text-xl font-bold">Skills</h3>
          <p className="text-gray-600 mt-2">Languages, frameworks, and tools I use regularly.</p>

          <div className="mt-4 flex flex-wrap gap-3">
            {[
              "HTML",
              "CSS",
              "JavaScript",
              "React",
              "Node.js",
              "Tailwind",
              "Bootstrap",
              "RESTful APIs",
              "Express",
              "MongoDB",
            ].map((s) => (
              <span key={s} className="px-3 py-1.5 rounded-full bg-white border text-sm shadow-sm">{s}</span>
            ))}
          </div>
        </section>
    </div>
  )
}

export default SkillsSection