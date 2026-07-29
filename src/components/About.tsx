import { motion } from "framer-motion";
import { FaGraduationCap, FaLaptopCode, FaCode } from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="bg-slate-900 py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="text-4xl font-bold text-center mb-12"
        >
          About <span className="text-blue-500">Me</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
          

            <p className="text-gray-400 leading-8 mb-6">
              I'm a Computer Science graduate passionate about building
              scalable web applications using Java, Spring Boot,
              React.js, Node.js, Express.js and MySQL.
            </p>

            <p className="text-gray-400 leading-8">
              I enjoy developing RESTful APIs, solving real-world
              problems and learning new technologies. My goal is to
              contribute to innovative software products while
              continuously improving my technical skills.
            </p>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="grid gap-6"
          >

            <div className="bg-slate-800 p-6 rounded-xl shadow-lg flex gap-5">
              <FaGraduationCap
                className="text-blue-500 text-3xl mt-1"
              />

              <div>
                <h4 className="text-xl font-semibold">
                  Education
                </h4>

                <p className="text-gray-400 mt-2">
                  B.Tech in Computer Science &
                  Engineering
                </p>

                <p className="text-gray-500">
                  SNIST | CGPA: 8.88
                </p>
              </div>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl shadow-lg flex gap-5">
              <FaLaptopCode
                className="text-blue-500 text-3xl mt-1"
              />

              <div>
                <h4 className="text-xl font-semibold">
                  Experience
                </h4>

                <p className="text-gray-400 mt-2">
                  Software Development Intern
                </p>

                <p className="text-gray-500">
                  nDMatrix Pvt Ltd
                </p>
              </div>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl shadow-lg flex gap-5">
              <FaCode
                className="text-blue-500 text-3xl mt-1"
              />

              <div>
                <h4 className="text-xl font-semibold">
                  Interests
                </h4>

                <p className="text-gray-400 mt-2">
                  Full Stack Development
                </p>

                <p className="text-gray-500">
                  Backend Development • AI • Cloud
                </p>
              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default About;