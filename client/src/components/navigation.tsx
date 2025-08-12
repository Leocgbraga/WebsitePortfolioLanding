import { useState, useEffect } from "react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? "bg-ds-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm" : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <img 
              src="/ds-logo.png" 
              alt="Daedastream Logo" 
              className="h-8 w-8 object-contain" 
              data-testid="logo-image"
              onError={(e) => {
                console.log('Logo failed to load: /ds-logo.png');
                e.currentTarget.style.display = 'none';
              }}
            />
            <span className="font-bold text-xl text-ds-night" data-testid="text-brand-name">Daedastream</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <button
              onClick={() => scrollToSection("hero")}
              className="text-ds-night hover:text-ds-azure transition-colors duration-200"
              data-testid="link-home"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("templates")}
              className="text-ds-night hover:text-ds-azure transition-colors duration-200"
              data-testid="link-templates"
            >
              Templates
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-ds-night hover:text-ds-azure transition-colors duration-200"
              data-testid="link-about"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-ds-night hover:text-ds-azure transition-colors duration-200"
              data-testid="link-services"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("team")}
              className="text-ds-night hover:text-ds-azure transition-colors duration-200"
              data-testid="link-team"
            >
              Team
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-ds-night hover:text-ds-azure transition-colors duration-200"
              data-testid="link-contact"
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
