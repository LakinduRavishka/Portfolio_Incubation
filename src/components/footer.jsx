import {
  Facebook,
  Instagram,
  Linkedin,
  Github,
  MapPin,
  Phone,
  Mail,
  Code2,
  Briefcase,
} from "lucide-react";
import Footerlogo from "../images/foterlogo.png";
export default function Footer() {
  const projects = [
    {
      name: "Portfolio Web Page",
      icon: <Github className="w-5 h-5" />,
      link: "#",
    },
    {
      name: "Business Web page",
      icon: <Briefcase className="w-5 h-5" />,
      link: "#",
    },
    {
      name: "Desktop Application",
      icon: <Code2 className="w-5 h-5" />,
      link: "#",
    },
    {
      name: "Salary Management System",
      icon: <Github className="w-5 h-5" />,
      link: "#",
    },
    { name: "Music App UI", icon: <Code2 className="w-5 h-5" />, link: "#" },
    { name: "Taxi App UI", icon: <Code2 className="w-5 h-5" />, link: "#" },
    {
      name: "Social Media Post Design (PS)",
      icon: <Github className="w-5 h-5" />,
      link: "#",
    },
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white py-16 px-6 lg:px-12">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          {/* Profile Section */}
          <div className="text-center lg:text-left">
            <div className="relative inline-block mb-6">
              <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-purple-500 shadow-lg shadow-purple-500/50">
                <img
                  src={Footerlogo}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Neon glow effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 opacity-20 blur-xl"></div>
            </div>

            <p className="text-gray-300 text-lg mb-6 max-w-sm mx-auto lg:mx-0">
              Passionate creator, innovating through design & technology.
            </p>

            {/* Social Media Icons */}
            <div className="flex gap-4 justify-center lg:justify-start">
              <a
                href="https://www.facebook.com/"
                className="w-12 h-12 bg-gray-800 hover:bg-purple-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                target="_blank"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/LakinduRavishka"
                target="_blank"
                className="w-12 h-12 bg-gray-800 hover:bg-purple-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/lakindu-ravishka-128459275/"
                target="_blank"
                className="w-12 h-12 bg-gray-800 hover:bg-purple-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Projects Section */}
          <div>
            <h3 className="text-2xl font-bold mb-6 uppercase tracking-wider">
              Projects
            </h3>
            <ul className="space-y-3">
              {projects.map((project, index) => (
                <li key={index}>
                  <a
                    href={project.link}
                    className="flex items-center gap-3 text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 group"
                  >
                    <span className="text-gray-500 group-hover:text-orange-600 transition-colors">
                      {project.icon}
                    </span>
                    <span className="border-b border-transparent group-hover:border-white">
                      {project.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-2xl font-bold mb-6 uppercase tracking-wider">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-orange-600 flex-shrink-0 mt-1" />
                <div>
                  <span className="text-gray-300">Matara, Sri Lanka</span>
                  <span className="ml-2 text-xl">🇱🇰</span>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-orange-600 flex-shrink-0" />
                <a
                  href="tel:+94767750118"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  +94 76 775 0118
                </a>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-orange-600 flex-shrink-0" />
                <a
                  href="mailto:lakinduravishka99@gmail.com"
                  className="text-gray-300 hover:text-white transition-colors break-all"
                >
                  lakinduravishka99@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 Copyright:{" "}
            <span className="text-white font-semibold">Lakindu Ravishka</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
