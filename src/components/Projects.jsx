import useInView from "../hooks/useInView";

const projects = [
  {
    title: "Management of Change (MoC) System",
    description:
      "Enterprise internal system to manage change requests, approvals, risk assessments, and document tracking.",
    tech: ["ASP.NET Core", "SQL Server", "React", "Tailwind"],
    github: "https://github.com/Nahwitama10",
    demo: null,
  },
  {
    title: "Portfolio Website",
    description:
      "Personal portfolio built to showcase frontend skills, animations, and clean UI using modern tooling.",
    tech: ["React", "Tailwind CSS", "Vite"],
    github: "https://github.com/nahwitama10/portfolio",
    demo: "https://portfolio-ibnu.vercel.app/",
  },
];

function Projects() {
  const [ref, isVisible] = useInView();

  return (
    <section
      id="projects"
      ref={ref}
      className={`
        px-8 py-24
        bg-rose-50
        transition-all duration-700 ease-out
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
      `}
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-emerald-50">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full blur-3xl opacity-30 animate-blob" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full blur-3xl opacity-30 animate-blob animation-delay-2000" />
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full blur-3xl opacity-30 animate-blob animation-delay-4000" />
        <div className="absolute bottom-20 right-6/8 w-72 h-72 bg-yellow-300 rounded-full blur-3xl opacity-30 animate-blob animation-delay-2000" />
      </div>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold mb-10">Projects</h2>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ title, description, tech, github, demo }) {
  return (
    <div
      className="
        group bg-white border rounded-2xl p-6
        hover:-translate-y-1
        hover:shadow-lg
        transition-all duration-300
      "
    >
      <h3 className="text-lg font-semibold mb-2 group-hover:underline">
        {title}
      </h3>

      <p className="text-neutral-600 mb-4 leading-relaxed">
        {description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {tech.map((item) => (
          <span
            key={item}
            className="
              text-xs px-3 py-1 rounded-full
              bg-neutral-100 text-neutral-700
            "
          >
            {item}
          </span>
        ))}
      </div>

      <div className="flex gap-4 text-sm font-medium">
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-600 hover:text-black transition"
          >
            GitHub →
          </a>
        )}

        {demo && (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-600 hover:text-black transition"
          >
            Live Demo →
          </a>
        )}
      </div>
    </div>
  );
}

export default Projects;
