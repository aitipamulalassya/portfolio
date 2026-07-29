import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-950 py-8 border-t border-slate-800">

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">

        <p className="text-gray-400">
          © {new Date().getFullYear()} Lassya Aitipamula. All Rights Reserved.
        </p>

        <div className="flex gap-6 mt-5 md:mt-0 text-2xl">

          <a
            href="https://github.com/aitipamulalassya"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/lassyaaitipamula"
            target="_blank"
            rel="noreferrer"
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

      </div>

    </footer>
  );
};

export default Footer;