import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-slate-950"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Section */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-blue-400 text-lg mb-3">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Lassya
            <span className="text-blue-500"> Aitipamula</span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-gray-300 mt-6">
         Full stack Developer
          </h2>

          <p className="text-gray-400 mt-6 text-lg leading-8 max-w-xl">
            Computer Science graduate passionate about building scalable
            full-stack applications using Java, Spring Boot, React.js,
            Node.js, and MySQL. I enjoy solving real-world problems and
            developing high-quality software.
          </p>

          <div className="flex gap-5 mt-8">

            <a
             href={`${import.meta.env.BASE_URL}Lassya_resume.pdf`}
              download
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold transition"
            >
              Download Resume
            </a>

            <a
              href="#projects"
              className="border border-blue-500 hover:bg-blue-500 px-6 py-3 rounded-xl transition"
            >
              View Projects
            </a>

          </div>

          <div className="flex gap-6 mt-10 text-3xl">

            <a
              href="https://github.com/aitipamulalassya"
              target="_blank"
              className="hover:text-blue-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/lassyaaitipamula"
              target="_blank"
              className="hover:text-blue-400 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:lassya2004@gmail.com"
              className="hover:text-blue-400 transition"
            >
              <FaEnvelope />
            </a>

          </div>
        </motion.div>

        {/* Right Section */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
         <img
  src={`${import.meta.env.BASE_URL}profile.png`}
  alt="Lassya"
  className="w-80 h-80 rounded-full object-cover border-4 border-blue-500 shadow-2xl"
/>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;