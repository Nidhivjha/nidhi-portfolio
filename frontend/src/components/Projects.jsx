/* eslint-disable react/prop-types */
import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import proctorlyImg from "../assets/privelege.png";
import flowmindImg from "../assets/semantic.png";
import careerquillImg from "../assets/rarity_score.jpeg";   // malware project image
import hiremeImg from "../assets/frontend.png";

const projects = [
  {
    title: "Privilege Escalation Detection",
    subtitle: "Linux Security Monitoring System",
    description:
      "Security-focused system to detect and prevent privilege escalation attempts on Linux environments through monitoring and rule-based threat detection.",
    highlights: [
      "Privilege misuse detection",
      "Linux security automation",
      "Threat monitoring workflows",
    ],
    tech: [
      "Python",
      "Linux",
      "Bash",
      "Security",
      "System Monitoring",
    ],
    github: "https://github.com/Nidhivjha/privilege-escalation-detection-prevention",
    live: "",
    image: proctorlyImg,
    accent: "from-red-400/40",
  },

  {
    title: "Semantic Search Engine",
    subtitle: "Vector Indexing & Retrieval System",
    description:
      "Implemented semantic document retrieval pipeline using vector embeddings and indexing to enable context-aware search across large text corpora.",
    highlights: [
      "Vector embeddings pipeline",
      "Semantic similarity search",
      "Efficient document retrieval",
    ],
    tech: [
      "Python",
      "NLP",
      "Vector DB",
      "Embeddings",
      "Machine Learning",
    ],
    github: "https://github.com/nidhijha0102-gif/sementic_search_and_vector_indexing_system",
    live: "",
    image: flowmindImg,
    accent: "from-violet-400/40",
  },
  {
  title: "Android Malware Detection GNN",
  subtitle: "Graph Neural Network Malware Classifier",
  description:
    "Developed an Android malware detection system using Graph Neural Networks to analyze application behavior and classify malicious APKs with graph-based learning techniques.",
  highlights: [
    "Graph-based malware detection",
    "Android APK behavioral analysis",
    "GNN-powered classification",
  ],
  tech: [
    "Python",
    "Graph Neural Networks",
    "Machine Learning",
    "Cybersecurity",
    "Android Security",
  ],
  github: "https://github.com/Nidhivjha/Android-Malware-Detection-GNN",
  live: "",
  image: careerquillImg,
  accent: "from-emerald-400/40",
},

  {
    title: "Vector Frontend Assignment",
    subtitle: "Frontend UI Development Project",
    description:
      "Built responsive frontend interface with modern UI practices, reusable components, and clean responsive layouts for production-style requirements.",
    highlights: [
      "Responsive design",
      "Reusable UI components",
      "Modern frontend practices",
    ],
    tech: [
      "React",
      "JavaScript",
      "HTML",
      "CSS",
    ],
    github: "https://github.com/nidhijha0102-gif/vector-frontend-assignment",
    live: "",
    image: hiremeImg,
    accent: "from-cyan-400/40",
  },
];

const ProjectCard = ({ project }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25 }}
      className="group rounded-xl border border-gray-700/40 bg-gray-900/20 backdrop-blur overflow-hidden"
    >
      <div className="relative h-40 sm:h-44 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover scale-105 blur-[2px] group-hover:blur-0 group-hover:scale-100 transition-all duration-500"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
        <motion.div
          initial={{ x: "-60%" }}
          whileHover={{ x: "60%" }}
          transition={{ duration: 1.2 }}
          className={`absolute inset-0 bg-linear-to-r ${project.accent} to-transparent opacity-60`}
        />
        <div className="absolute bottom-3 left-4">
          <h3 className="text-base sm:text-lg font-semibold text-white">{project.title}</h3>
          <p className="text-xs text-[#27CBCB]">{project.subtitle}</p>
        </div>
      </div>

      <div className="px-4 sm:px-5 py-3 sm:py-4 space-y-3 sm:space-y-4">
        <p className="text-gray-300 text-sm leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1 sm:gap-2 text-xs text-gray-400">
          {project.highlights.map((h) => (
            <span key={h} className="text-xs">• {h}</span>
          ))}
        </div>

        <div className="flex flex-wrap gap-1 sm:gap-2">
          {project.tech
            .slice(0, expanded ? project.tech.length : 4)
            .map((t) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="px-2 py-1 text-xs rounded-md bg-gray-950 border border-gray-700/40 text-gray-400"
              >
                {t}
              </motion.span>
            ))}
          {project.tech.length > 4 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="px-2 py-1 text-xs rounded-md border border-gray-700/40 text-[#27CBCB] hover:bg-[#27CBCB]/10 transition-colors"
            >
              {expanded ? "− less" : `+${project.tech.length - 4}`}
            </button>
          )}
        </div>

        <div className="flex gap-4 text-gray-400 pt-2">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            <FaGithub size={16} />
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="px-4 sm:px-6 md:px-8 lg:ml-65 lg:p-5 space-y-6 sm:space-y-8 max-w-6xl lg:mr-36 mx-auto"
    >
      <div>
        <h2 className="text-3xl sm:text-4xl font-bold text-[#27CBCB] text-center lg:text-left">
          Featured Projects
        </h2>
        <p className="mt-2 text-[#80978F] text-base sm:text-lg max-w-xl text-center lg:text-left mx-auto lg:mx-0">
         Projects showcasing my work across software engineering, AI/ML, cybersecurity, and frontend development.
        </p>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.12 } },
        }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
      >
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </motion.div>

      <div className="flex justify-center text-[#27CBCB]">
        <a
          href="https://github.com/Nidhivjha"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 group"
        >
          <span className="relative">
            View all projects on GitHub
            <span className="absolute left-1/2 -bottom-1 h-0.5 w-0 bg-[#27CBCB] transition-all duration-300 group-hover:w-full group-hover:left-0" />
          </span>
          <ExternalLink
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </a>
      </div>
    </motion.section>
  );
};

export default Projects;