import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaInstagram,
  FaHeart,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      {/* Glow Effects */}
      <div className="absolute inset-0">
        <div className="absolute left-1/4 top-0 h-64 w-64 bg-violet-600/10 blur-[120px]" />
        <div className="absolute right-1/4 bottom-0 h-64 w-64 bg-cyan-500/10 blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-10 items-center">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Kasinath"
                className="h-12 w-12"
              />

              <div>
                <h3 className="text-xl font-bold">
                  Kasinath
                </h3>

                <p className="text-sm text-gray-400">
                  Frontend Developer
                </p>
              </div>
            </div>

            <p className="mt-4 text-gray-400 text-sm leading-relaxed max-w-sm">
              Building fast, scalable and user-focused
              digital experiences with modern web
              technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="font-semibold mb-4">
              Quick Links
            </h4>

            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
              <a href="#about" className="hover:text-violet-400 transition">
                About
              </a>

              <a href="#projects" className="hover:text-violet-400 transition">
                Projects
              </a>

              <a href="#experience" className="hover:text-violet-400 transition">
                Experience
              </a>

              <a href="#skills" className="hover:text-violet-400 transition">
                Skills
              </a>

              <a href="#contact" className="hover:text-violet-400 transition">
                Contact
              </a>
            </div>
          </div>

          {/* Socials */}
          <div className="flex flex-col items-center md:items-end">
            <h4 className="font-semibold mb-4">
              Connect
            </h4>

            <div className="flex gap-4">
              <a
                href="https://github.com/kasinath-anilkumar"
                target="_blank"
                rel="noreferrer"
                className="h-11 w-11 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center hover:border-violet-500 hover:text-violet-400 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="h-11 w-11 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center hover:border-violet-500 hover:text-violet-400 transition"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:kasinathanikumar@gmail.com"
                className="h-11 w-11 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center hover:border-violet-500 hover:text-violet-400 transition"
              >
                <FaEnvelope />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="h-11 w-11 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center hover:border-violet-500 hover:text-violet-400 transition"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Kasinath
            Anilkumar. All rights reserved.
          </p>

          {/* <p className="flex items-center gap-2 text-sm text-gray-500">
            Crafted with
            <FaHeart className="text-violet-500" />
            using React & Tailwind CSS
          </p> */}
        </div>
      </div>
    </footer>
  );
}

export default Footer;