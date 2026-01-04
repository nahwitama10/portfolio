function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 border-b">
      <span className="text-lg font-semibold">
        Ibnu Nahwitama
      </span>

      <div className="space-x-6 text-sm">
        <a href="#skills" className="px-2 py-1">Skills</a>
        <a href="#projects" className="px-2 py-1">Projects</a>
        <a href="#contact" className="px-2 py-1">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
