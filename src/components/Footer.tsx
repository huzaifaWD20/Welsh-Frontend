import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import welshLogo from "@/assets/welsh-logo-removebg.png";

const Footer = () => {
  const { elementRef, isVisible } = useScrollAnimation();

  return (
    <footer className="bg-background border-t border-border py-12 relative overflow-hidden" ref={elementRef}>
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-5 left-5 w-16 h-16 border border-primary/20 rounded-full animate-float"></div>
        <div className="absolute bottom-10 right-20 w-10 h-10 border border-primary/15 rounded-full animate-float" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className={`space-y-4 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
          }`}>
            <div className="flex items-center space-x-2 group">
              <img 
                src={welshLogo} 
                alt="Welsh Companies FL" 
                className="h-8 w-8 transition-transform duration-300 group-hover:scale-110" 
              />
              <div>
                <h3 className="font-bold text-primary group-hover:text-primary-light transition-colors duration-300">WELSH</h3>
                <p className="text-xs text-muted-foreground leading-none">COMMERCIAL REAL ESTATE</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300">
              Based in Naples, Florida, serving Lee and Collier counties with excellence in Commercial Real Estate.
            </p>
          </div>

          {/* Quick Links */}
          <div className={`space-y-4 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`} style={{ transitionDelay: '0.2s' }}>
            <h4 className="font-semibold text-foreground">Quick Links</h4>
            <div className="space-y-2">
              {["Services", "Properties", "Development", "About"].map((link, index) => (
                <a 
                  key={link}
                  href={`#${link.toLowerCase()}`} 
                  className="block text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-2"
                  style={{ transitionDelay: `${index * 0.1}s` }}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className={`space-y-4 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
          }`} style={{ transitionDelay: '0.4s' }}>
            <h4 className="font-semibold text-foreground">Contact</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="hover:text-foreground transition-colors duration-300">Naples, Florida</p>
              <p className="hover:text-foreground transition-colors duration-300">Lee & Collier Counties</p>
              <p className="text-primary font-medium hover:text-primary-light transition-colors duration-300">
                20+ Years of Experience
              </p>
            </div>
          </div>
        </div>

        <div className={`border-t border-border mt-8 pt-8 text-center transition-all duration-1000 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`} style={{ transitionDelay: '0.6s' }}>
          <p className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300">
            © 2024 Welsh Companies FL, Inc. All rights reserved.
          </p>
          
          {/* Decorative line */}
          <div className="mt-4 flex justify-center">
            <div className="w-24 h-0.5 bg-gradient-primary rounded-full animate-text-reveal" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;