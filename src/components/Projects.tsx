import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "TEAMFLOW",
    image: "/teamflow.png",
    description:
      "A full-stack project management platform with RBAC, Kanban board, Calendar view, task management, notifications, analytics dashboard, comments, file attachments, and RCA workflow.",
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MySQL",
      "Sequelize",
      
    ],
    github: "https://github.com/aitipamulalassya/TeamFlow",
  
  },
  {
    title: "ByteBazaar",
    image: "/bytebazaar.png",
    description:
      "A digital marketplace where creators can upload and manage digital products with JWT authentication, Cloudinary storage, and a responsive dashboard.",
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MySQL",
     
      "Cloudinary",
      "Tailwind CSS",
    ],
    github: "https://github.com/aitipamulalassya/ByteBazaar",
  
  },
  {
    title: "AI Learning Assistant",
    image: "/ai-learning.png",
    description:
      "AI-powered learning platform that generates document summaries, quizzes, and document-aware AI chat using Google Gemini API.",
    tech: [
      "Spring Boot",
      "React",
      "MySQL",
      "Gemini API",
      "Cloudinary",
      
    ],
    github:
      "https://github.com/aitipamulalassya/AI-Learning-Assistant",
   
  },
  {
    title: "AgriHub",
    image: "/agrithub.png",
    description:
      "Agricultural platform connecting farmers and buyers with crop listing, product management, and responsive UI.",
    tech: ["React", "Tailwind CSS"],
    github: "https://github.com/aitipamulalassya/AgriConnect",
  
  },
  {
    title: "LRU Cache Visualizer",
    image: "/lru.png",
    description:
      "Interactive visualization of the Least Recently Used (LRU) cache algorithm with animations.",
    tech: ["HTML","CSS", "JavaScript"],
    github: "https://github.com/aitipamulalassya/LRU-Cache",
  
  },

];

const Projects = () => {
  const [showMore, setShowMore] = useState(false);

  const visibleProjects = showMore
    ? projects
    : projects.slice(0, 3);

  return (
    <section
      id="projects"
      className="bg-slate-950 py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-16"
        >
          My <span className="text-blue-500">Projects</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {visibleProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              className="bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
            >
              {/* <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover"
              /> */}

              <div className="p-6">

                <h3 className="text-2xl font-bold mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-400 leading-7 mb-5">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="bg-blue-600/20 text-blue-400 text-sm px-3 py-1 rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  {/* <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 border border-blue-500 px-4 py-2 rounded-lg hover:bg-blue-500 transition"
                  >
                    <FaExternalLinkAlt />
                    Demo
                  </a> */}
                                 
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Show More / Show Less Button */}
        {projects.length > 3 && (
          <div className="flex justify-center mt-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowMore(!showMore)}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold transition duration-300 shadow-lg"
            >
              {showMore ? "Show Less ↑" : "Show More ↓"}
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;