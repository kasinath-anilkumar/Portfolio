import { motion } from "framer-motion";

function SkillCard({ category, items, icon: Icon, color }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6"
    >
      {/* Background Icon */}
      <div className="absolute -right-8 -bottom-8 text-[120px] text-white/[0.04] transition duration-500 group-hover:scale-110">
        <Icon />
      </div>

      {/* Glow */}
      <div
        className="absolute -right-16 -top-16 h-48 w-48 blur-3xl opacity-20"
        style={{
          backgroundColor: color,
        }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold text-white">
              {category}
            </h3>

            <p className="text-gray-500 text-sm mt-1">
              {items.length} Technologies
            </p>
          </div>

          <div
            className="h-14 w-14 rounded-2xl border border-white/10 flex items-center justify-center text-2xl"
            style={{
              backgroundColor: `${color}20`,
              color,
            }}
          >
            <Icon />
          </div>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-3">
          {items.map((skill) => (
            <div
              key={skill}
              className="px-4 py-2 rounded-xl bg-black/20 border border-white/10 text-gray-300 text-sm hover:border-white/20 hover:text-white transition"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default SkillCard;