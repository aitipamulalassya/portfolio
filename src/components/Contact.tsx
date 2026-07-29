import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="bg-slate-900 py-24 px-6">
      <div className="max-w-5xl mx-auto text-center">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-5"
        >
          Let's <span className="text-blue-500">Connect</span>
        </motion.h2>

        <p className="text-gray-400 text-lg mb-12">
          I'm currently looking for Software Engineer opportunities.
          Feel free to reach out!
        </p>

        <div className="grid md:grid-cols-2 gap-6">

          <a
            href="mailto:lassya2004@gmail.com"
            className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 transition flex items-center gap-4"
          >
            <FaEnvelope className="text-blue-500 text-3xl" />
            <div>
              <h3 className="font-semibold">Email</h3>
              <p className="text-gray-400">
                lassya2004@gmail.com
              </p>
            </div>
          </a>

          <a
            href="tel:+917207795398"
            className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 transition flex items-center gap-4"
          >
            <FaPhone className="text-blue-500 text-3xl" />
            <div>
              <h3 className="font-semibold">Phone</h3>
              <p className="text-gray-400">
                +91 7207795398
              </p>
            </div>
          </a>

          <a
            href="https://github.com/aitipamulalassya"
            target="_blank"
            rel="noreferrer"
            className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 transition flex items-center gap-4"
          >
            <FaGithub className="text-blue-500 text-3xl" />
            <div>
              <h3 className="font-semibold">GitHub</h3>
              <p className="text-gray-400">
                github.com/aitipamulalassya
              </p>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/lassyaaitipamula"
            target="_blank"
            rel="noreferrer"
            className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 transition flex items-center gap-4"
          >
            <FaLinkedin className="text-blue-500 text-3xl" />
            <div>
              <h3 className="font-semibold">LinkedIn</h3>
              <p className="text-gray-400">
                linkedin.com/in/lassyaaitipamula
              </p>
            </div>
          </a>

        </div>

      </div>
    </section>
  );
};

export default Contact;