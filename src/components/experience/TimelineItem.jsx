import { motion } from "framer-motion";

function TimelineItem({ experience }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative pl-12 pb-16"
    >
      <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-violet-500 shadow-[0_0_20px_#8b5cf6]" />

      <span className="text-violet-400 text-sm">
        {experience.year}
      </span>

      <h3 className="text-2xl font-semibold mt-2">
        {experience.title}
      </h3>

      <h4 className="text-gray-400 mt-1">
        {experience.company}
      </h4>

      <p className="text-gray-500 mt-4 leading-relaxed">
        {experience.description}
      </p>
    </motion.div>
  );
}

export default TimelineItem;