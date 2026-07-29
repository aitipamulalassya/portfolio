import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

const Experience = () => {
  return (
    <section id="experience" className="bg-slate-900 py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-16"
        >
          Work <span className="text-blue-500">Experience</span>
        </motion.h2>

        <div className="relative border-l-4 border-blue-500 pl-10">

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -left-[58px] bg-blue-500 p-3 rounded-full shadow-lg">
              <FaBriefcase className="text-white text-xl" />
            </div>

            <div className="bg-slate-800 rounded-2xl shadow-lg p-8 hover:shadow-blue-500/30 transition">

              <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
                <div>
                  <h3 className="text-2xl font-bold">
                    Software Development Intern
                  </h3>

                  <p className="text-blue-400 font-medium mt-1">
                    nDMatrix Pvt Ltd
                  </p>
                </div>

                <span className="text-gray-400 mt-3 md:mt-0">
                  Jan 2026 – Present
                </span>
              </div>

              <ul className="list-disc list-inside text-gray-300 space-y-3 leading-8">

                <li>
                  Built and integrated RESTful APIs for seamless communication
                  between frontend and backend applications.
                </li>

                <li>
                  Developed reusable React components and optimized SQL queries
                  to improve application performance and maintainability.
                </li>

                <li>
                  Designed, tested, debugged, and enhanced features for an
                  EdTech platform while participating in code reviews and using
                  Git for version control.
                </li>

              </ul>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Experience;