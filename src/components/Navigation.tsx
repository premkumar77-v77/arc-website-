import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-xl font-semibold text-primary">Spatial Morph Architects</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
              <NavLink to="/" className={({ isActive }) =>
                `text-sm font-medium transition-colors duration-300 ${isActive ? "text-primary" : "text-muted-foreground hover:text-primary"}`
              }>
                Home
              </NavLink>
              <NavLink to="/about" className={({ isActive }) =>
                `text-sm font-medium transition-colors duration-300 ${isActive ? "text-primary" : "text-muted-foreground hover:text-primary"}`
              }>
                About
              </NavLink>
              <a href="/projects" className={
"text-sm font-medium transition-colors duration-300 text-muted-foreground hover:text-primary"
              }>
                Projects
              </a>
              <NavLink to="/contact" className={({ isActive }) =>
                `text-sm font-medium transition-colors duration-300 ${isActive ? "text-primary" : "text-muted-foreground hover:text-primary"}`
              }>
                Contact
              </NavLink>

          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden animate-fade-in">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-background border-t border-border">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary hover:bg-muted/50 rounded-md transition-colors duration-300"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              ))}

            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;