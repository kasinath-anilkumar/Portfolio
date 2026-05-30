import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="relative py-16 sm:py-20 md:py-24 overflow-hidden"
    >
      <div className="mx-4 sm:mx-6 md:mx-8 lg:mx-12 xl:mx-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 sm:p-10 md:p-14 text-center hover:border-violet-500/30 transition-all duration-500"
        >
          {/* Background Icon */}
          <div className="absolute -right-8 -bottom-8 text-[140px] text-white/[0.04] pointer-events-none">
            <FaEnvelope />
          </div>

          {/* Glow Effects */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -right-16 -top-16 h-56 w-56 bg-violet-600/20 blur-3xl" />

            <div className="absolute -left-16 bottom-0 h-56 w-56 bg-cyan-500/15 blur-3xl" />
          </div>

          <div className="relative z-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-black/20 mb-6">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs text-gray-300">
                Available for opportunities
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              Let's create something
              <br />
              people love to use.
            </h2>

            {/* Description */}
            <p className="mt-5 text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Whether you have a project in mind, an exciting opportunity,
              or simply want to connect, I'd love to hear from you and
              explore how we can build something meaningful together.
            </p>

            {/* CTA */}
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=kasinathanikumar@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 mt-8 px-7 py-4 rounded-2xl bg-violet-600 hover:bg-violet-700 transition-all duration-300 text-white font-medium"
            >
              Get In Touch
              <FaArrowRight />
            </a>

            {/* Socials */}
            <div className="flex justify-center gap-4 sm:gap-5 mt-8">
              <a
                href="https://github.com/kasinath-anilkumar"
                target="_blank"
                rel="noreferrer"
                className="h-12 w-12 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center hover:border-violet-500 hover:text-violet-400 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/kasinath-anilkumar-63059130a"
                target="_blank"
                rel="noreferrer"
                className="h-12 w-12 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center hover:border-violet-500 hover:text-violet-400 transition"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=kasinathanikumar@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 w-12 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center hover:border-violet-500 hover:text-violet-400 transition"
              >
                <FaEnvelope />
              </a>
            
          </div>

          {/* Email */}
          <p className="mt-5 text-sm text-gray-500">
            kasinathanikumar@gmail.com
          </p>
      </div>
    </motion.div>
      </div >
    </section >
  );
}

export default Contact;