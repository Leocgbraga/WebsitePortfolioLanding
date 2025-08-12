import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
      setIsMobileMenuOpen(false); // Close mobile menu when navigating
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm" : "bg-transparent"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button 
              onClick={() => scrollToSection("hero")}
              className="flex items-center space-x-2 sm:space-x-3 hover:opacity-80 transition-opacity duration-200"
              data-testid="button-home-logo"
            >
              <img 
                src="/ds-logo.png" 
                alt="Daedastream Logo" 
                className="h-6 w-6 sm:h-8 sm:w-8 object-contain" 
                data-testid="logo-image"
                onError={(e) => {
                  console.log('Logo failed to load: /ds-logo.png');
                  e.currentTarget.style.display = 'none';
                }}
              />
              <span className="font-bold text-lg sm:text-xl text-ds-night" data-testid="text-brand-name">Daedastream</span>
            </button>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              <button
                onClick={() => scrollToSection("portfolio")}
                className="text-ds-night hover:text-ds-azure transition-colors duration-200 font-medium"
                data-testid="link-portfolio"
              >
                Portfolio
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-ds-night hover:text-ds-azure transition-colors duration-200 font-medium"
                data-testid="link-about"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-ds-night hover:text-ds-azure transition-colors duration-200 font-medium"
                data-testid="link-pricing"
              >
                Pricing
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-ds-night hover:text-ds-azure transition-colors duration-200 font-medium"
                data-testid="link-contact"
              >
                Contact
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-ds-night hover:text-ds-azure hover:bg-ds-lavender/20 transition-all duration-200"
              data-testid="button-mobile-menu"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="fixed top-16 left-0 right-0 bg-white shadow-xl border-b border-gray-100">
            <div className="px-4 py-6 space-y-4">
              <button
                onClick={() => scrollToSection("portfolio")}
                className="block w-full text-left py-3 px-4 text-lg font-medium text-ds-night hover:text-ds-azure hover:bg-ds-lavender/20 rounded-lg transition-all duration-200"
                data-testid="mobile-link-portfolio"
              >
                Portfolio
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="block w-full text-left py-3 px-4 text-lg font-medium text-ds-night hover:text-ds-azure hover:bg-ds-lavender/20 rounded-lg transition-all duration-200"
                data-testid="mobile-link-about"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="block w-full text-left py-3 px-4 text-lg font-medium text-ds-night hover:text-ds-azure hover:bg-ds-lavender/20 rounded-lg transition-all duration-200"
                data-testid="mobile-link-pricing"
              >
                Pricing
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left py-3 px-4 text-lg font-medium text-ds-night hover:text-ds-azure hover:bg-ds-lavender/20 rounded-lg transition-all duration-200"
                data-testid="mobile-link-contact"
              >
                Contact
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
