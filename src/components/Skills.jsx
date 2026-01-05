import useInView from "../hooks/useInView";

function Skills() {
  const [ref, isVisible] = useInView();
  
  return (
    <section
      id="skills"
      ref={ref}
      className={`
        px-8 py-16 bg-teal-50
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
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-semibold mb-8">
          Skills
        </h2>

        <div className="flex flex-wrap gap-3">
          {[
            "ASP.NET Core",
            "C#",
            "SQL Server",
            "JavaScript",
            "React",
            "REST API",
            "Git",
            "HTML & CSS",
          ].map((skill) => (
            <span
              key={skill}
              className="
                px-4 py-2
                rounded-full
                bg-white
                border border-neutral-300
                text-sm font-medium
                shadow-sm

                

                transition
                duration-200
                ease-out

                hover:-translate-y-1
                hover:scale-105
                hover:shadow-md
                cursor-default hover:cursor-pointer hover-lift
                hover:border-neutral-800 hover:text-neutral-900
              "
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
