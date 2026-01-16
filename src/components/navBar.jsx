import { useState } from "react";
import { Menu, X } from "lucide-react";
import Navlogo from "../images/navbarlogo.png"

export default function NavBar() {
  const [activeLink, setActiveLink] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: "home", label: "HOME", href: "#home" },
    { id: "about", label: "ABOUT", href: "#about" },
    { id: "services", label: "SERVICES", href: "#services" },
    { id: "projects", label: "PROJECTS", href: "#projects" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="w-16 h-16 rounded-full border-4  overflow-hidden">
              <img
                src={Navlogo}
                alt="LAKINDU"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setActiveLink(link.id)}
                className={`relative text-sm font-semibold tracking-wider transition-colors duration-300 ${
                  activeLink === link.id
                    ? "text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {link.label}
                {activeLink === link.id && (
                  <span className="absolute -bottom-2 left-0 right-0 h-0.5 bg-red-600"></span>
                )}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => {
                    setActiveLink(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-sm font-semibold tracking-wider py-2 transition-colors duration-300 ${
                    activeLink === link.id ? "text-white" : "text-gray-400"
                  }`}
                >
                  {link.label}
                  {activeLink === link.id && (
                    <span className="ml-2 inline-block w-2 h-2 bg-red-600 rounded-full"></span>
                  )}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
