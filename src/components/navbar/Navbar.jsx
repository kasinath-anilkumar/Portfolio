import { useEffect, useState } from "react";
import {
  FiDownload,
  FiMenu,
  FiX,
} from "react-icons/fi";

const navLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      navLinks.forEach((link) => {
        const section = document.getElementById(link.id);

        if (!section) return;

        const top = section.offsetTop - 120;
        const bottom = top + section.offsetHeight;

        if (
          window.scrollY >= top &&
          window.scrollY < bottom
        ) {
          setActiveSection(link.id);
        }
      });
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      window.scrollTo({
        top: section.offsetTop - 90,
        behavior: "smooth",
      });

      setMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-[#050816]/70 border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="h-20 md:h-24 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              className="h-10 w-10 md:h-12 md:w-12"
              alt="Logo"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`group relative text-sm transition-all duration-300 cursor-pointer ${
                  activeSection === item.id
                    ? "text-white"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {item.label}

                <span
                  className={`absolute left-1/2 -bottom-4 -translate-x-1/2 rounded-full bg-violet-500 transition-all duration-300 ${
                    activeSection === item.id
                      ? "h-1.5 w-1.5 opacity-100"
                      : "h-1.5 w-1.5 opacity-0"
                  }`}
                />
              </button>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            {/* Desktop CV Button */}
            <a
              href="/Kasinath_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="hidden md:flex items-center gap-3 px-6 py-3 rounded-2xl border border-violet-500/40 bg-violet-500/5 backdrop-blur-xl hover:bg-violet-500/10 transition-all duration-300"
            >
              <span className="text-sm font-medium">
                Download CV
              </span>

              <FiDownload size={16} />
            </a>

            {/* Mobile Menu */}
            <button
              onClick={() =>
                setMenuOpen(!menuOpen)
              }
              className="lg:hidden text-white text-2xl"
            >
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen
            ? "max-h-[500px] border-t border-white/10"
            : "max-h-0"
        }`}
      >
        <div className="bg-[#050816]/95 backdrop-blur-xl">
          <nav className="flex flex-col py-4">
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() =>
                  scrollToSection(item.id)
                }
                className={`px-6 py-4 text-left transition ${
                  activeSection === item.id
                    ? "text-violet-400"
                    : "text-gray-300"
                }`}
              >
                {item.label}
              </button>
            ))}

            <a
              href="/Kasinath_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="mx-6 mt-4 flex items-center justify-center gap-2 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 transition"
            >
              Download CV
              <FiDownload />
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Navbar;