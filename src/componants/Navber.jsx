import React, { useState } from "react";
import Overlymenue from "./Overlymenue";
import logo from "../assets/logo.jpg";

const Navber = () => {
  const [menu, setMenu] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
          <div className="flex items-center justify-between px-6 py-3 rounded-2xl backdrop-blur-md bg-white/5 border border-white/10 shadow-lg">
            
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="logo"
                className="w-10 h-10 rounded-full object-cover"
              />

              <h2 className="text-xl font-bold text-white hidden sm:block">
                Uttam Kumar
              </h2>
            </div>

            {/* Desktop Menu */}
            <ul className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-[#1cd8d2] transition duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenu(true)}
              className="md:hidden flex flex-col gap-1"
            >
              <span className="w-6 h-[2px] bg-white"></span>
              <span className="w-6 h-[2px] bg-white"></span>
              <span className="w-6 h-[2px] bg-white"></span>
            </button>
          </div>
        </div>
      </nav>

      <Overlymenue menu={menu} setMenu={setMenu} />
    </>
  );
};

export default Navber;