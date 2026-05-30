import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function ProjectCard({ project, reverse }) {
  const handleClick = (e, project, link) => {
    if (project.private) {
      e.preventDefault();
      alert(
        "Contact me for access to this project. It is private or a SaaS product."
      );
      return;
    }

    window.open(link, "_blank");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* Project Image */}
      <div className="overflow-hidden rounded-xl border border-white/10 h-[320px] sm:h-[350px] md:h-[380px] lg:h-[420px]">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover hover:scale-105 transition duration-500"
        />
      </div>

      {/* Content */}
      <div>
        <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-violet-400">
          {project.title}
        </h3>

        <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-5 sm:mb-6">
          {project.description}
        </p>

        {/* Tech Stack Logos */}
        <div className="flex flex-wrap gap-3 mb-6 sm:mb-8">
          {project.tech.map((tech) => (
            <div
              key={tech.name}
              title={tech.name}
              className="h-12 w-12 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center hover:border-violet-500/40 hover:bg-violet-500/10 transition-all duration-300"
            >
              <img
                src={tech.logo}
                alt={tech.name}
                className="h-6 w-6 object-contain"
              />
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-3 sm:gap-4">
          <button
            onClick={(e) => handleClick(e, project, project.live)}
            className="flex items-center cursor-pointer gap-2 px-4 sm:px-5 py-3 rounded-full bg-violet-600 hover:bg-violet-700 transition text-sm sm:text-base"
          >
            Live Demo
            <FaExternalLinkAlt size={14} />
          </button>

          <button
            onClick={(e) => handleClick(e, project, project.github)}
            className="flex items-center cursor-pointer gap-2 px-4 sm:px-5 py-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition text-sm sm:text-base"
          >
            <FaGithub />
            GitHub
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default ProjectCard;