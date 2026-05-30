
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaGithub,
  FaLinkedin,
  FaReact,
} from "react-icons/fa";

import {
  FaNodeJs,
  FaEnvelope,
  FaInstagram,
  // FaXTwitter,
} from "react-icons/fa6";

import { SiJavascript, SiTailwindcss } from "react-icons/si";

function Skill({ icon, text }) {
  return (
    <div className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl border border-white/10 bg-black/20 backdrop-blur-xl text-xs sm:text-sm md:text-base text-white">
      {icon}
      <span>{text}</span>
    </div>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center sm:pt-18 md:pt-20"
      style={{
        backgroundImage: "url('/banner2.png')",
        backgroundSize: "cover",
        backgroundPosition:
          window.innerWidth < 640
            ? "70% center"
            : window.innerWidth < 768
              ? "75% center"
              : window.innerWidth < 1024
                ? "85% center"
                : "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#050816]/95 via-[#050816]/75 to-[#050816]/20" />

      <div className="relative z-10 w-full mx-4 sm:mx-6 md:mx-8 lg:mx-12 xl:mx-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-[750px]"
        >
          {/* Availability Badge */}
          <div className="inline-flex items-center gap-2 sm:gap-3 px-3 sm:px-4 md:px-5 py-2 sm:py-3 rounded-full border border-white/10 bg-black/20 backdrop-blur-xl mb-4">
            <span className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs sm:text-sm text-gray-300">
              Available for new opportunities
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-2xl sm:text-3xl md:text-6xl font-bold sm:tracking-tight md:tracking-wider text-white">
            <span className="text-violet-500"> Frontend Engineer</span>
            <br />
            crafting{" "}
            <span className="text-violet-500">
              fast, scalable
            </span>
            <br />
            and <span className="text-violet-500">user-focused</span> web
            <br />
            experiences.
          </h1>

          {/* Description */}
          <p className="mt-8 sm:mt-8 md:mt-6 text-sm sm:text-base md:text-lg text-gray-300 max-w-[600px] leading-relaxed">
            I build modern web applications that are performant,
            accessible and user-centric using React, Node.js and
            modern frontend technologies.
          </p>

          {/* Skills */}
          <div className="flex flex-wrap gap-2 sm:gap-3 mt-2 sm:mt-6 md:mt-2">            <Skill
            icon={<FaReact className="text-cyan-400" />}
            text="React"
          />

            <Skill
              icon={<SiJavascript className="text-yellow-400" />}
              text="JavaScript"
            />

            <Skill
              icon={<FaNodeJs className="text-green-500" />}
              text="Node.js"
            />

            <Skill
              icon={<SiTailwindcss className="text-sky-400" />}
              text="Tailwind CSS"
            />
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2 sm:mt-6 md:mt-3 lg:mt-6">
            <a
              href="#projects"
              className="flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-6 md:px-8 py-3 md:py-4 rounded-2xl bg-violet-600 hover:bg-violet-700 transition-all text-sm sm:text-base text-white font-medium"
            >
              View My Work
              <FaArrowRight />
            </a>

            <a
              href="/Kasinath_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="text-center px-5 sm:px-6 md:px-8 py-3 md:py-4 rounded-2xl border border-white/10 bg-black/20 backdrop-blur-xl hover:bg-white/10 transition-all text-sm sm:text-base text-white font-medium"
            >
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 md:gap-5 mt-6 md:mt-8">
            <a
              href="https://github.com/kasinath-anilkumar"
              target="_blank"
              rel="noreferrer"
              className="text-xl md:text-2xl text-gray-400 hover:text-white transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/kasinath-anilkumar-63059130a"
              target="_blank"
              rel="noreferrer"
              className="text-xl md:text-2xl text-gray-400 hover:text-[#0A66C2] transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=kasinathanikumar@gmail.com"
              target="_blank"
              rel="noreferrer"
              className="text-xl md:text-2xl text-gray-400 hover:text-red-400 transition"
            >
              <FaEnvelope />
            </a>

            <a
              href="https://instagram.com/ka5inath"
              target="_blank"
              rel="noreferrer"
              className="text-xl md:text-2xl text-gray-400 hover:text-pink-400 transition"
            >
              <FaInstagram />
            </a>

            {/* <a
              href="https://x.com/YOUR_USERNAME"
              target="_blank"
              rel="noreferrer"
              className="text-xl md:text-2xl text-gray-400 hover:text-white transition"
            >
              <FaXTwitter />
            </a> */}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;

