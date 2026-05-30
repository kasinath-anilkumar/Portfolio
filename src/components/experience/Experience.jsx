import { motion } from "framer-motion";
import { experiences } from "../../data/experience";
import TimelineItem from "./TimelineItem";

function Experience() {
  return (
    <section
      id="experience"
      className="py-12 px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <p className="text-violet-400 uppercase tracking-widest mb-4">
            My Journey
          </p>

          <h2 className="text-5xl font-bold">
            From student to <span className="text-violet-400">frontend developer.</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            A timeline of learning, building products, gaining real-world experience,
            and continuously growing as a developer.
          </p>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-2 top-0 w-[2px] h-full bg-gradient-to-b from-violet-500 to-cyan-500" />

          {experiences.map((experience, index) => (
            <TimelineItem
              key={index}
              experience={experience}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;