import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useCounterAnimation } from "@/hooks/useScrollAnimation";
import { useEffect, useState } from "react";
import officeBuilding from "@/assets/office-a-building.jpeg";

const FeatureSection = () => {
  const [scrollY, setScrollY] = useState(0);
  const { elementRef: propertyRef, isVisible: propertyVisible } = useScrollAnimation();
  const { elementRef: experienceRef, isVisible: experienceVisible } = useScrollAnimation();
  const { elementRef: counterRef, count } = useCounterAnimation(140, 2500);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="space-y-0">
      {/* Property Management Section */}
      <section 
        ref={propertyRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000"
          style={{ 
            backgroundImage: `url(${officeBuilding})`,
            transform: `translateY(${scrollY * 0.3}px) scale(1.05)`
          }}
        >
          <div className="absolute inset-0 bg-gradient-overlay"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4">
          <div className={`max-w-3xl transition-all duration-1000 ${
            propertyVisible 
              ? "opacity-100 translate-y-0" 
              : "opacity-0 translate-y-20"
          }`}>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
              <span className="inline-block animate-slide-in-left stagger-delay-1">Centralized Property</span>
              <br />
              <span className="inline-block text-gradient animate-slide-in-left stagger-delay-2">Management Saves</span>
              <br />
              <span className="inline-block animate-slide-in-left stagger-delay-3">You Stress & Time</span>
            </h2>
            
            <div className="mt-8 text-primary-foreground/90 animate-fade-in-up stagger-delay-4">
              <p className="text-sm uppercase tracking-widest">CLASS A OFFICE SPACE - FIFTH THIRD BANK BUILDING</p>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-20 h-20 border border-primary-light/30 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-10 w-12 h-12 border border-primary-light/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
      </section>

      {/* Experience Section */}
      <section 
        ref={experienceRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary"
      >
        <div className="absolute inset-0 bg-gradient-primary opacity-90"></div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className={`mb-8 transition-all duration-1000 ${
              experienceVisible 
                ? "opacity-100 scale-100" 
                : "opacity-0 scale-90"
            }`}>
              <span 
                ref={counterRef}
                className="text-6xl md:text-8xl lg:text-9xl font-bold text-primary-foreground block animate-counter-up"
              >
                {count}+
              </span>
              <span className="text-2xl md:text-3xl text-primary-light animate-fade-in-up stagger-delay-2">
                Years
              </span>
            </div>
            
            <h2 className={`text-3xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight transition-all duration-1000 ${
              experienceVisible 
                ? "opacity-100 translate-y-0" 
                : "opacity-0 translate-y-20"
            }`}>
              <span className="inline-block text-gradient animate-slide-in-right stagger-delay-3">of Experience</span>
              <br />
              <span className="inline-block animate-slide-in-right stagger-delay-4">At Your Service</span>
            </h2>
            
            <div className={`mt-8 text-primary-foreground/90 transition-all duration-1000 ${
              experienceVisible 
                ? "opacity-100" 
                : "opacity-0"
            }`}>
              <p className="text-sm uppercase tracking-widest animate-fade-in-up stagger-delay-5">
                CLASS B OFFICE SPACE - VANDERBILT COMMONS
              </p>
            </div>
          </div>
        </div>

        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary-light/10 rounded-full blur-xl animate-glow-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-primary-light/15 rounded-full blur-lg animate-glow-pulse" style={{ animationDelay: '1s' }}></div>
      </section>
    </div>
  );
};

export default FeatureSection;