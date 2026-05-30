import {
  FaReact,
  FaServer,
  FaDatabase,
  FaTools,
} from "react-icons/fa";

export const skills = [
  {
    category: "Frontend",
    icon: FaReact,
    color: "#61DAFB",
    items: [
      "React",
      "JavaScript",
      "Redux",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },

  {
    category: "Backend",
    icon: FaServer,
    color: "#22C55E",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
    ],
  },

  {
    category: "Database",
    icon: FaDatabase,
    color: "#10B981",
    items: [
      "MongoDB",
      "Mongoose",
      "Firebase",
    ],
  },

  {
    category: "Tools & Deployment",
    icon: FaTools,
    color: "#A855F7",
    items: [
      "Git",
      "GitHub",
      "Vercel",
      "Postman",
      "Cloudinary",
    ],
  },
];