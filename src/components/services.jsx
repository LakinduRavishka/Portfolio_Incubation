import { ArrowRight, Code2, Feather } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M21.469 6.825c.84 1.537 1.318 3.3 1.318 5.175 0 3.979-2.156 7.456-5.363 9.325l3.295-9.527c.615-1.54.82-2.771.82-3.864 0-.405-.026-.78-.07-1.11m-7.981.105c.647-.03 1.232-.105 1.232-.105.582-.075.514-.93-.067-.899 0 0-1.755.135-2.88.135-1.064 0-2.85-.15-2.85-.15-.585-.03-.661.855-.075.885 0 0 .54.061 1.125.09l1.68 4.605-2.37 7.08L5.354 6.9c.649-.03 1.234-.1 1.234-.1.585-.075.516-.93-.065-.896 0 0-1.746.138-2.874.138-.2 0-.438-.008-.69-.015C5.036 3.138 7.699 1.5 10.738 1.5c2.242 0 4.281.857 5.82 2.257-.037-.002-.072-.007-.11-.007-1.06 0-1.812.923-1.812 1.914 0 .89.513 1.643 1.06 2.531.411.72.89 1.643.89 2.977 0 .915-.354 1.994-.821 3.479l-1.075 3.585-3.9-11.61.001.014zM12 22.784c-1.059 0-2.081-.153-3.048-.437l3.237-9.406 3.315 9.087c.024.053.05.101.078.149-1.12.393-2.325.607-3.582.607M1.295 12c0-1.615.355-3.148.985-4.512l5.425 14.846C4.237 20.565 1.295 16.645 1.295 12M12 0C5.385 0 0 5.385 0 12s5.385 12 12 12 12-5.385 12-12S18.615 0 12 0z" />
        </svg>
      ),
      title: "Wordpress",
      link: "#",
    },
    {
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z" />
        </svg>
      ),
      title: "HTML",
      link: "#",
    },
    {
      icon: <Code2 className="w-12 h-12" />,
      title: "Web Development",
      link: "#",
    },
    {
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z" />
        </svg>
      ),
      title: "CSS",
      link: "#",
    },
    {
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M7.01 10.207h-.944l-.515 2.648h.838c.556 0 .97-.105 1.242-.314.272-.21.455-.559.55-1.049.092-.47.05-.802-.124-.995-.175-.193-.523-.29-1.047-.29zM12 5.688C5.373 5.688 0 8.514 0 12s5.373 6.313 12 6.313S24 15.486 24 12c0-3.486-5.373-6.312-12-6.312zm-3.26 7.451c-.261.25-.575.438-.94.565-.365.127-.794.19-1.286.19h-.838l-.516 2.648H3.336l1.252-6.424h2.492c.654 0 1.159.114 1.514.341.355.228.532.604.532 1.127 0 .341-.058.643-.174.906-.116.262-.288.491-.517.685zm3.977 2.955h-1.872c-.035-.118-.066-.23-.093-.336-.027-.106-.046-.194-.058-.265l-.19-.924-.11-.494c-.05-.223-.118-.394-.202-.513-.084-.119-.202-.21-.353-.273-.152-.062-.365-.094-.641-.094h-.53l-.708 3.631H6.239l1.252-6.424h2.675c.581 0 1.037.071 1.368.214.331.143.556.357.675.642.119.286.142.654.07 1.105-.049.313-.142.599-.279.858-.137.259-.31.486-.518.683-.208.196-.447.354-.715.474.135.049.253.108.355.178.102.07.193.148.273.235.08.087.148.186.203.297.055.111.102.235.14.371.038.136.068.284.09.445.023.161.038.337.046.529l.045.563c.006.108.017.211.032.31.015.099.036.184.063.258.027.074.063.136.109.187.046.051.109.082.19.094v.103zm2.985-1.116c.074-.36.112-.753.115-1.182.003-.429-.057-.811-.18-1.149-.123-.337-.34-.602-.652-.794-.312-.192-.756-.288-1.332-.288h-2.581l-1.252 6.424h1.82l.548-2.812h.43c.292 0 .506.047.64.143.134.096.227.249.278.46.051.211.076.486.076.825 0 .205-.018.42-.054.645-.036.226-.065.423-.088.59h1.858c.032-.117.057-.252.074-.405.017-.153.026-.307.026-.462 0-.314-.024-.602-.073-.864-.049-.262-.122-.486-.219-.672-.097-.186-.219-.336-.366-.45.368-.18.653-.427.857-.742.204-.315.341-.67.411-1.065z" />
        </svg>
      ),
      title: "PHP",
      link: "#",
    },
    {
      icon: <Feather className="w-12 h-12" />,
      title: "Photoshop",
      link: "#",
    },
  ];

  return (
    <section className="bg-black text-white py-20 px-6 lg:px-12" id="services">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">What I Do</h2>
          <p className="text-gray-300 text-lg max-w-4xl mx-auto leading-relaxed">
            Explore my expertise in web development, design, and programming.
            From WordPress and HTML to PHP and Photoshop, I craft creative and
            functional digital solutions tailored to your needs.
          </p>
        </div>

        {/* Services Grid */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <a
              key={index}
              href={service.link}
              className="group bg-gray-800/50 hover:bg-gray-700/50 rounded-2xl p-8 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-orange-600/20 flex items-center justify-between"
            >
              <div className="flex items-center gap-6">
                <div className="text-white group-hover:text-orange-600 transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-semibold">{service.title}</h3>
              </div>
              <ArrowRight className="w-6 h-6 text-white group-hover:text-orange-600 group-hover:translate-x-2 transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <button className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-orange-600/50">
            View All
          </button>
        </div>
      </div>
    </section>
  );
}
