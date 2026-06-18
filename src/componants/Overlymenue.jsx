import React from "react";

const Overlymenue = ({ menu, setMenu }) => {
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <div
      className={`fixed inset-0 z-[100] bg-black/95 backdrop-blur-lg transition-all duration-500 ${
        menu
          ? "opacity-100 visible"
          : "opacity-0 invisible"
      }`}
    >
      {/* Close Button */}
      <button
        onClick={() => setMenu(false)}
        className="absolute top-6 right-6 text-white text-4xl"
      >
        ×
      </button>

      {/* Menu Links */}
      <div className="h-full flex flex-col items-center justify-center gap-8">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setMenu(false)}
            className="text-3xl font-bold text-white hover:text-[#1cd8d2] transition"
          >
            {link.name}
          </a>
        ))}
      </div>
    </div>
  );
};

export default Overlymenue;