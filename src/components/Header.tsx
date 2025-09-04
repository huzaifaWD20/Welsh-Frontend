import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from "lucide-react";
import welshLogo from "@/assets/welsh-logo-removebg.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const leftNavItems = [
    { name: "HOME", href: "#" },
    { name: "SERVICES", href: "#services" },
    { name: "PROPERTIES", href: "#properties" },
  ];

  const rightNavItems = [
    { name: "DEVELOPMENT & ARCHITECTURE", href: "#development" },
    { name: "ABOUT", href: "#about" },
    { name: "TENANT LOGIN", href: "#tenant-login" },
  ];

  const NavLink = ({ item, index, delay = 0 }) => (
    <a
      href={item.href}
      className="relative text-base font-semibold text-foreground transition-all duration-300 hover:text-primary group overflow-hidden inline-block whitespace-nowrap"
      style={{ animationDelay: `${(index + delay) * 0.1}s` }}
    >
      <span className="block transition-transform duration-300 group-hover:-translate-y-full">
        {item.name}
      </span>
      <span className="absolute top-full left-0 block transition-transform duration-300 group-hover:-translate-y-full">
        {item.name}
      </span>
    </a>
  );

  return (
    <>
      <style> {`
        @keyframes fade-in-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-down {
          animation: fade-in-down 0.5s ease-out forwards;
        }
      `}</style>
      
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-lg" 
          : "bg-white"
      }`}>
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-28 relative">
            
            {/* Left Navigation */}
            <nav className="hidden lg:flex items-center space-x-10 flex-1">
              {leftNavItems.map((item, index) => (
                <NavLink key={item.name} item={item} index={index} />
              ))}
            </nav>

            {/* Centered Logo */}
            <div className="flex items-center justify-center animate-fade-in-down">
              <img 
                src={welshLogo} 
                alt="Welsh Companies FL" 
                className="w-24 h-24 object-contain transition-transform duration-300 hover:scale-110" 
              />
            </div>

            {/* Right Navigation */}
            <nav className="hidden lg:flex items-center space-x-10 flex-1 justify-end">
              {rightNavItems.map((item, index) => (
                <NavLink key={item.name} item={item} index={index} delay={leftNavItems.length} />
              ))}
            </nav>

            {/* Contact Section */}
            {/* <div className="hidden lg:flex items-center space-x-3 ml-8">
              <Phone className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-300 cursor-pointer">
                CONTACT US
              </span>
            </div> */}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden transition-all duration-300 hover:scale-110"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden border-t border-gray-200 bg-white/95 backdrop-blur-md animate-fade-in-down">
              <nav className="flex flex-col space-y-4 p-4">
                {[...leftNavItems, ...rightNavItems].map((item, index) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-sm font-medium text-foreground hover:text-primary transition-all duration-300 hover:translate-x-2"
                    style={{ animationDelay: `${index * 0.1}s` }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                ))}
                <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-gray-200">
                  <Phone className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium text-foreground">
                    CONTACT US
                  </span>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;