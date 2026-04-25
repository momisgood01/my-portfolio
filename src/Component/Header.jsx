import React from "react";

const Header = () => {
  return (
    <div className="bg-gray-50 text-gray-800 antialiased">
      <header className="max-w-6xl gap-2 mx-auto px-6 py-8 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold tracking-tight">
          Raji Sulaimon — FullStack Dev
        </h1>
        <nav className="flex items-center gap-4">
          <a href="#projects" className="text-sm hover:underline">
            Projects
          </a>
          <a href="#skills" className="text-sm hover:underline">
            Skills
          </a>
          <a href="#contact" className="text-sm hover:underline">
            Contact
          </a>
        </nav>
      </header>
    </div>
  );
};

export default Header;
