import { Facebook, Linkedin, Github } from "lucide-react";
import { FaHackerrank } from "react-icons/fa";
import Img1 from "../images/my.jpg";
import cvFile from "../images/lakindu.pdf";

export default function header() {
  const handleDownloadCV = () => {
    // Method 1: Using imported file
    const link = document.createElement("a");
    link.href = cvFile;
    link.download = "cFile.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  return (
    <>
      <style>
        {`
          @keyframes words {
            0%, 20% {
              content: "Web developer";
            }
            21%, 40% {
              content: "UI/UX Developer";
            }
            41%, 60% {
              content: "Graphic Designer";
            }
            61%, 80% {
              content: "Freelancer";
            }
            81%, 100% {
              content: "Full Stack developer";
            }
          }

          @keyframes typing {
            10%, 15%, 30%, 35%, 50%, 55%, 70%, 75%, 90%, 95% {
              width: 0;
            }
            5%, 20%, 25%, 40%, 45%, 60%, 65%, 80%, 85% {
              width: calc(100% + 8px);
            }
          }

          .animated-text::before {
            content: "Web developer";
            color: #ea580c;
            animation: words 20s infinite;
          }

          .animated-text::after {
            content: "";
            position: absolute;
            width: calc(100% + 8px);
            height: 100%;
            border-left: 3px solid #ea580c;
            right: -8px;
            background: black;
            animation: typing 20s infinite;
          }
        `}
      </style>

      <header
        className="relative min-h-screen bg-black text-white overflow-hidden"
        id="home"
      >
        <div className="container mx-auto px-6 lg:px-12 py-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">
            {/* Left Content */}
            <div className="space-y-8 z-10">
              {/* Badge */}
              <div className="inline-block">
                <span className="bg-orange-600 text-white px-6 py-2 rounded-full text-sm font-semibold uppercase tracking-wide">
                  Hello, I am
                </span>
              </div>

              {/* Name */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Mr. Lakindu Ravishka
              </h1>

              {/* Title with Animation */}
              <div className="text-2xl md:text-3xl lg:text-4xl">
                <p className="inline">I'm a </p>
                <span className="relative inline-block font-bold animated-text ml-2"></span>
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={handleDownloadCV}
                  className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
                >
                  Download CV
                </button>
                <button className="border-2 border-white hover:bg-white hover:text-black text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300">
                  My Work
                </button>
              </div>

              {/* Social Icons */}
              <div className="flex gap-6 pt-4">
                <a
                  href="https://web.facebook.com/"
                  target="_blank"
                  className="text-orange-600 hover:text-orange-700 transition-colors duration-300"
                  aria-label="Facebook"
                >
                  <Facebook size={32} fill="currentColor" />
                </a>
                <a
                  href="https://www.linkedin.com/in/lakindu-ravishka-128459275/"
                  className="text-orange-600 hover:text-orange-700 transition-colors duration-300"
                  target="_blank"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={32} fill="currentColor" />
                </a>
                <a
                  href="https://github.com/LakinduRavishka"
                  className="text-orange-600 hover:text-orange-700 transition-colors duration-300"
                  target="_blank"
                  aria-label="GitHub"
                >
                  <Github size={32} fill="currentColor" />
                </a>
                <a
                  href="https://www.hackerrank.com/profile/lakinduravishka1"
                  className="text-orange-600 hover:text-orange-700 transition-colors duration-300"
                  target="_blank"
                  aria-label="Portfolio"
                >
                  <FaHackerrank size={32} fill="currentColor" />
                </a>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative lg:block hidden">
              <div className="relative w-full h-full flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent z-10"></div>
                <img
                  src={Img1}
                  alt="Profile"
                  className="w-full max-w-md h-auto object-cover grayscale opacity-80 hover:opacity-100 hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Background Gradient Effect */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-orange-900/10 to-transparent pointer-events-none"></div>
      </header>
    </>
  );
}
