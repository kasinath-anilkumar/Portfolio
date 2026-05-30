import { motion } from "framer-motion";
import SkillCard from "./SkillCard";
import { skills } from "../../data/skills";

function Skills() {
  return (
    <section
      id="skills"
      className="relative py-20 sm:py-24 md:py-28 lg:py-32 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute left-0 top-20 h-72 w-72 bg-violet-600/10 blur-[120px]" />

      <div className="relative z-10 mx-4 sm:mx-6 md:mx-8 lg:mx-12 xl:mx-16">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <p className="text-violet-400 uppercase tracking-[0.25em] text-xs sm:text-sm mb-4">
            Technical Skills
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Tools <span className="text-violet-400">&</span> Technologies
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base md:text-lg">
            Technologies I use to build modern, scalable and
            user-friendly web applications.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <SkillCard
              key={skill.category}
              category={skill.category}
              items={skill.items}
              icon={skill.icon}
              color={skill.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;