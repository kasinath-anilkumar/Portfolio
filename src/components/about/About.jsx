import { motion } from "framer-motion";
import { FaCode, FaLaptopCode, FaRocket, FaLightbulb } from "react-icons/fa";

function About() {
  const stats = [
    {
      value: "3+",
      label: "Years Experience",
      icon: <FaCode />,
    },
    {
      value: "30+",
      label: "Projects Built",
      icon: <FaLaptopCode />,
    },
    {
      value: "100%",
      label: "Dedication",
      icon: <FaRocket />,
    },
    {
      value: "∞",
      label: "Learning Mindset",
      icon: <FaLightbulb />,
    },
  ];

  return (
    <section
      id="about"
      className="relative py-12 sm:py-12 md:py-16 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute left-0 top-20 h-72 w-72 bg-violet-600/10 blur-[120px]" />

      <div className="relative z-10 mx-4 sm:mx-6 md:mx-8 lg:mx-12 xl:mx-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-violet-400 uppercase tracking-[0.25em] text-sm mb-4">
              About Me
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              <span className="text-violet-400">Building</span> products that <span className="text-violet-400">people enjoy</span> using.
            </h2>

            <p className="mt-6 text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed">
              I'm a React Developer focused on building fast,
              intuitive and scalable digital experiences. I enjoy
              transforming complex ideas into products that people
              genuinely enjoy using, with a strong emphasis on
              performance, usability and clean architecture.
            </p>

            <p className="mt-4 text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed">
              Over the past few years, I've worked on SaaS platforms,
              ecommerce applications, social products and restaurant
              management systems, taking projects from concept to
              deployment while creating seamless user experiences
              across devices.
            </p>

            <p className="mt-4 text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed">
              Beyond writing code, I'm passionate about product
              thinking, solving real-world problems and continuously
              exploring new technologies that help teams build better
              software.
            </p>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-4 sm:gap-5"
          >
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 sm:p-6 hover:border-violet-500/30 transition-all duration-300"
              >
                <div className="text-violet-400 text-xl sm:text-2xl mb-4">
                  {item.icon}
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold">
                  {item.value}
                </h3>

                <p className="mt-2 text-gray-400 text-xs sm:text-sm">
                  {item.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;