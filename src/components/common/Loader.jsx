import { motion } from "framer-motion";

function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-[#050816] flex items-center justify-center z-[100]"
    >
      <h1 className="text-5xl font-bold">
        Kasi<span className="text-violet-500">.</span>
      </h1>
    </motion.div>
  );
}

export default Loader;