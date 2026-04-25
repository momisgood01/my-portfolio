import React from 'react'
import { Mail } from "lucide-react";
const Contact = () => {
  return (
    <div className="bg-gray-50 text-gray-800 antialiased ">
        {/* CONTACT */}
        <section id="contact" className="py-12 max-w-6xl mx-auto px-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="text-xl font-bold">Contact</h3>
            <p className="text-gray-600 mt-2">Interested in working together? Send a message or email me directly.</p>

            <form className="mt-6 grid gap-4 sm:grid-cols-2">
              <input className="border rounded-lg px-4 py-2" placeholder="Your name" />
              <input className="border rounded-lg px-4 py-2" placeholder="Your email" />
              <input className="sm:col-span-2 border rounded-lg px-4 py-2" placeholder="Subject" />
              <textarea className="sm:col-span-2 border rounded-lg px-4 py-2 h-28" placeholder="Message"></textarea>

              <button type="button" className="sm:col-span-2 bg-black text-white px-4 py-2 rounded-lg">Send message</button>
            </form>

            <div className="mt-6 flex gap-4 items-center text-gray-700">
              <Mail size={18} />
              <a href="mailto:momisgood99@gmail.com" className="hover:underline">momisgood99@gmail.com</a>
            </div>
          </div>
        </section>
    </div>
  )
}

export default Contact