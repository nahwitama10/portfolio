function Projects() {
  return (
    <section id="projects" className="px-8 py-16 bg-gray-50">
      <h2 className="text-2xl font-semibold mb-6">
        Projects
      </h2>

      <div className="max-w-5xl mx-auto">
        <div className="border rounded-lg p-6 hover:shadow-md transition">
          <h3 className="font-semibold text-lg">
            Management of Change (MoC)
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            ASP.NET Core · SQL Server · JavaScript
          </p>

          <p className="mt-3 text-gray-700">
            Built a Management of Change (MoC) workflow system featuring
            role-based approvals, document attachments, and automated
            notifications for reviewers and initiators.
          </p>
        </div>

        {/* Add more projects here later */}
      </div>
    </section>
  );
}

export default Projects;
