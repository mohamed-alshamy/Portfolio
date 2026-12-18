import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#050816]/80 backdrop-blur-md border-b border-cyan-500/20 z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-8 h-20 flex justify-between items-center">

        <a
          href="#home"
          className="text-2xl font-bold text-cyan-400 hover:text-cyan-300 transition duration-300"
        >
          Mohamed Alshamy
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-8 text-white">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="hover:text-cyan-400 duration-300 font-medium"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white hover:text-cyan-400 transition duration-300"
          aria-label="Toggle Menu"
        >
          {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>

      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <ul className="md:hidden bg-[#050816]/95 border-t border-cyan-500/20 px-6 py-4 flex flex-col gap-4 text-white">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block py-1 hover:text-cyan-400 duration-300 font-medium"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
