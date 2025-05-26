import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

export default function Page() {
  return (
    <main className="h-screen flex items-center justify-center">
      <section className="text-center">
          <h1 className="text-4xl font-bold dark:text-gray-200 text-gray-800 mb-6">Let&#39;s Connect</h1>
          <p className="text-lg dark:text-gray-400 text-gray-600 mb-12">
            Feel free to reach out to me through the platforms below or send me a message directly.
          </p>

          <div className="flex justify-center gap-8 mb-16">
            <a
              href="https://github.com/jconvencido"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-16 h-16 bg-gray-100 hover:bg-gray-200 rounded-full shadow-md transition-all duration-300"
            >
              <FontAwesomeIcon icon={faGithub} size="2x" className="text-gray-800" />
            </a>
            <a
              href="https://linkedin.com/in/jconvencido"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-16 h-16 bg-gray-100 hover:bg-gray-200 rounded-full shadow-md transition-all duration-300"
            >
              <FontAwesomeIcon icon={faLinkedin} size="2x" className="text-blue-600" />
            </a>
            <a
              href="mailto:judeandy@jconvencido.com"
              className="flex items-center justify-center w-16 h-16 bg-gray-100 hover:bg-gray-200 rounded-full shadow-md transition-all duration-300"
            >
              <FontAwesomeIcon icon={faEnvelope} size="2x" className="text-red-500" />
            </a>
          </div>
        </section>
    </main>
  );
}