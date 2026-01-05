import { useState } from "react";
import useInView from "../hooks/useInView";

function Contact() {
  const [ref, isVisible] = useInView();
  const [copied, setCopied] = useState(false);

  const email = "nahwitama2000@gmail.com";

  const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`
        px-8 py-24 bg-teal-50
        transition-all duration-700 ease-out
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
      `}
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full blur-3xl opacity-30 animate-blob" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full blur-3xl opacity-30 animate-blob animation-delay-2000" />
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full blur-3xl opacity-30 animate-blob animation-delay-4000" />
        <div className="absolute bottom-20 right-6/8 w-72 h-72 bg-yellow-300 rounded-full blur-3xl opacity-30 animate-blob animation-delay-2000" />
      </div>
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border p-8">
          <h2 className="text-2xl font-semibold mb-6">Contact</h2>

          <div className="flex flex-col gap-4">
            {/* Email */}
            <div
              onClick={copyEmail}
              role="button"
              tabIndex={0}
              className="
                flex items-center gap-3
                cursor-pointer
                text-neutral-600
                hover:text-black
                transition-colors
                select-none
              "
            >
            <EmailIcon />
            <span className={`font-medium transition-all ${copied ? "text-green-600" : ""}`}>
              {copied ? "Copied!" : "nahwitama2000@gmail.com"}
            </span>
          </div>

            {/* GitHub */}
            <ContactItem
              href="https://github.com/Nahwitama10"
              label="GitHub"
              icon={<GitHubIcon />}
            />

            {/* LinkedIn */}
            <ContactItem
              href="https://www.linkedin.com/in/ibnu-nahwitama-a00bb3221/"
              label="LinkedIn"
              icon={<LinkedInIcon />}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({ href, icon, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="
        flex items-center gap-3
        text-neutral-600
        hover:-translate-y-1
        hover:text-black
        transition-colors
      "
    >
      {icon}
      <span className="font-medium">{label}</span>
    </a>
  );
}

/* --- Icons (inline SVG) --- */
function EmailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 6l-10 7L2 6" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.48 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.36-3.37-1.36-.46-1.2-1.12-1.52-1.12-1.52-.92-.65.07-.64.07-.64 1.02.07 1.56 1.08 1.56 1.08.9 1.58 2.36 1.12 2.94.85.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.15-4.56-5.1 0-1.13.39-2.05 1.03-2.77-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.2 9.2 0 0 1 12 7.9c.85.004 1.71.12 2.51.35 1.9-1.33 2.74-1.05 2.74-1.05.56 1.42.21 2.47.1 2.73.64.72 1.03 1.64 1.03 2.77 0 3.96-2.34 4.84-4.57 5.09.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.8 0 .26.18.59.69.48A10.03 10.03 0 0 0 22 12.26C22 6.58 17.52 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM3 8.98h3.96V21H3zM9.5 8.98H13.3v1.64h.05c.53-1 1.82-2.06 3.75-2.06 4 0 4.74 2.7 4.74 6.21V21h-3.96v-5.37c0-1.28-.02-2.93-1.79-2.93-1.79 0-2.07 1.4-2.07 2.84V21H9.5z" />
    </svg>
  );
}

export default Contact;
