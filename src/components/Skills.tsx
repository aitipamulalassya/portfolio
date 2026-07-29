import { motion } from "framer-motion";
import {
  FaJava,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaDocker,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiJavascript,
  SiTypescript,
  SiPostman,
  SiGooglegemini,
} from "react-icons/si";

const skills = [
  { name: "Java", icon: <FaJava size={40} className="text-orange-500" /> },
  { name: "Spring Boot", icon: <SiSpringboot size={40} className="text-green-500" /> },
  { name: "React.js", icon: <FaReact size={40} className="text-cyan-400" /> },
  { name: "Node.js", icon: <FaNodeJs size={40} className="text-green-400" /> },
  { name: "Express.js", icon: <SiExpress size={40} className="text-white" /> },
  { name: "JavaScript", icon: <SiJavascript size={40} className="text-yellow-400" /> },
  { name: "TypeScript", icon: <SiTypescript size={40} className="text-blue-500" /> },
  { name: "MySQL", icon: <SiMysql size={40} className="text-blue-400" /> },
  { name: "MongoDB", icon: <SiMongodb size={40} className="text-green-500" /> },
  { name: "HTML5", icon: <FaHtml5 size={40} className="text-orange-600" /> },
  { name: "CSS3", icon: <FaCss3Alt size={40} className="text-blue-500" /> },
  { name: "Git", icon: <FaGitAlt size={40} className="text-red-500" /> },
  { name: "GitHub", icon: <FaGithub size={40} className="text-white" /> },
  { name: "Docker", icon: <FaDocker size={40} className="text-blue-400" /> },
  { name: "Postman", icon: <SiPostman size={40} className="text-orange-500" /> },
  { name: "Gemini API", icon: <SiGooglegemini size={40} className="text-purple-400" /> },
];

const Skills = () => {
  return (
    <section id="skills" className="bg-slate-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="text-4xl font-bold text-center mb-14"
        >
          Technical <span className="text-blue-500">Skills</span>
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">

          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.05,
                duration: 0.4,
              }}
              whileHover={{
                scale: 1.08,
              }}
              className="bg-slate-800 rounded-2xl p-8 text-center shadow-lg hover:shadow-blue-500/20 transition"
            >
              <div className="flex justify-center mb-5">
                {skill.icon}
              </div>

              <h3 className="font-semibold text-lg">
                {skill.name}
              </h3>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Skills;