import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-slate-950 dark:bg-white text-gray-400 dark:text-gray-600 border-t border-white/10 dark:border-black/10">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">© {year} Dnyaneshwar Algule. All rights reserved.</p>

          <div className="flex gap-6">
            <a
              href="https://github.com/Dnyaneshwar7821"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-gray-400 dark:text-gray-600 hover:text-blue-400 transition-colors"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/dnyaneshwar-algule-757758231"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-gray-400 dark:text-gray-600 hover:text-blue-400 transition-colors"
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href="mailto:dnyaneshwaralgule2003@gmail.com"
              aria-label="Email"
              className="text-gray-400 dark:text-gray-600 hover:text-blue-400 transition-colors"
            >
              <MdEmail size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
