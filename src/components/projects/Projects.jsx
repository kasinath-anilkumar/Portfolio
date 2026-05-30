import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { projects } from "../../data/projects";

function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden py-8 sm:py-8 md:py-14 mx-4"
    >
      {/* Glow */}
      <div className="absolute top-20 right-0 h-72 w-72 sm:h-96 sm:w-96 bg-violet-600/10 blur-[120px]" />

      <div>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16 md:mb-20 lg:mb-24"
        >
          <p className="text-violet-400 uppercase tracking-[0.25em] text-xs sm:text-sm mb-2 sm:mb-4">
            Contributions & Work
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Featured <span className="text-violet-400">Projects</span>
          </h2>

          <p className="text-gray-400 mt-3 sm:mt-4 md:mt-6 max-w-2xl mx-auto text-sm sm:text-base">
            A selection of projects focused on performance,
            user experience and scalable frontend architecture.
          </p>
        </motion.div>

        {/* Projects */}
        <div className="space-y-16 max-w-7xl mx-auto sm:space-y-20 md:space-y-24 lg:space-y-32">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              reverse={index % 2 !== 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;