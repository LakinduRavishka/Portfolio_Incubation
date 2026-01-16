import Prpject1 from "../images/projects/project1.png";
import Prpject2 from "../images/projects/project2.png";
import Prpject3 from "../images/projects/project3.png";
import Prpject4 from "../images/projects/project4.png";
import Prpject5 from "../images/projects/project5.png";
import Prpject6 from "../images/projects/project6.png";

export default function Project() {
  const Projects = [
    {
      id: 1,
      title: "Portfolio Website",
      image: Prpject1,
      technologies: ["HTML", "CSS", "PHP", "Bootstrap", "MySQL"],
    },
    {
      id: 2,
      title: "Desktop Application",
      image: Prpject2,
      technologies: ["C#", ".NET", "MySQL"],
    },
    {
      id: 3,
      title: "Salary Management System",
      image: Prpject3,
      technologies: ["C#", ".NET", "MySQL"],
    },
    {
      id: 4,
      title: "Real Estate Website",
      image: Prpject4,
      technologies: ["WordPress"],
    },
    {
      id: 5,
      title: "Music Streaming App UI",
      image: Prpject5,
      technologies: ["Figma"],
    },
    {
      id: 6,
      title: "Taxi Booking Mobile App UI",
      image: Prpject6,
      technologies: ["Figma"],
    },
  ];

  return (
    <section className="bg-black text-white py-20 px-6 lg:px-12" id="projects">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">Projects</h2>
          <p className="text-gray-300 text-lg max-w-5xl mx-auto leading-relaxed">
            Showcasing a collection of innovative works that blend creativity
            and technology, crafted with precision to reflect unique artistic
            vision and expertise in design and development.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Projects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer"
            >
              {/* Project Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/70 transition-all duration-300"></div>

              {/* Content - Always Visible */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3 className="text-2xl font-bold mb-3 transform transition-all duration-300 group-hover:-translate-y-2">
                  {project.title}
                </h3>

                {/* Technologies - Shown on Hover */}
                <div className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Border Effect on Hover */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-orange-600 rounded-2xl transition-all duration-300"></div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-orange-600/50">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
}
