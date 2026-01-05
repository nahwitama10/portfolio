function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-rose-50/80 backdrop-blur border-b z-50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Brand */}
        <span className="text-lg font-semibold tracking-tight">
          Ibnu Nahwitama
        </span>

        {/* Navigation */}
        <div className="flex items-center gap-2">
          <NavItem href="#skills">Skills</NavItem>
          <NavItem href="#projects">Projects</NavItem>
          <NavItem href="#contact">Contact</NavItem>
        </div>
      </div>
    </nav>
  );
}

function NavItem({ href, children }) {
  return (
    <a
      href={href}
      className="
        px-4 py-2 rounded-full text-sm font-medium
        text-neutral-600
        hover:text-black
        hover:bg-neutral-100
        transition-all duration-200 ease-out
      "
    >
      {children}
    </a>
  );
}

export default Navbar;
