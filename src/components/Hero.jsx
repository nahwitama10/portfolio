import useInView from "../hooks/useInView";

function Hero() {
  const [ref, isVisible] = useInView();

  return (
    <section
      ref={ref}
      className={`
        relative min-h-screen flex items-center overflow-hidden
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
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-neutral-500 mb-3">
            Hi, my name is
          </p>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Ibnu Nahwitama
          </h1>

          <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-700 mb-6">
            Fullstack .NET Developer & Frontend Engineer
          </h2>

          <p className="text-neutral-600 leading-relaxed mb-8">
            I build reliable backend systems with ASP.NET Core and create
            clean, responsive user interfaces using React and Tailwind CSS.
            I focus on performance, maintainability, and real-world usability.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="
                px-6 py-3 rounded-lg
                bg-black text-white
                hover:bg-neutral-800
                transition
              "
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="
                px-6 py-3 rounded-lg
                border
                text-neutral-700
                hover:text-black hover:border-neutral-400
                transition
              "
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
