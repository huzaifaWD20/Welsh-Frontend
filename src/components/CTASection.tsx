import { Button } from "@/components/ui/button";
import { useEffect, useState, useRef } from "react";

const CTASection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState({
    experience: 0,
    projects: 0,
    clients: 0,
    satisfaction: 0
  });
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          startCounterAnimation();
        }
      },
      { threshold: 0.3 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const startCounterAnimation = () => {
    const targets = {
      experience: 20,
      projects: 70,
      clients: 30,
      satisfaction: 98
    };

    const duration = 2000;
    const increment = 50;

    Object.keys(targets).forEach(key => {
      let current = 0;
      const target = targets[key];
      const step = target / (duration / increment);

      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        setCounters(prev => ({
          ...prev,
          [key]: Math.floor(current)
        }));
      }, increment);
    });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap');
        
        .font-montserrat {
          font-family: 'Montserrat', sans-serif;
        }
        
        .text-burgundy {
          color: #69161d;
        }
        
        .bg-burgundy {
          background-color: #69161d;
        }
        
        .border-burgundy {
          border-color: #69161d;
        }
        
        .slide-up-animation {
          transform: translateY(50px);
          opacity: 0;
          transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        .slide-up-visible {
          transform: translateY(0);
          opacity: 1;
        }
        
        .counter-animation {
          transition: all 0.3s ease-out;
        }
      `}</style>

      <section className="py-20 bg-white" ref={elementRef}>
        <div className="container mx-auto px-6">
          
          {/* Stats Section */}
          <div className={`bg-gray-50 py-16 mb-20 slide-up-animation ${isVisible ? 'slide-up-visible' : ''}`}>
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                
                {/* Experience */}
                <div className="space-y-2">
                  <p className="font-montserrat text-sm uppercase tracking-wider text-gray-600 mb-4">
                    YEARS OF EXPERIENCE
                  </p>
                  <div className="counter-animation">
                    <span className="font-montserrat text-4xl md:text-5xl font-bold text-burgundy">
                      {counters.experience}
                    </span>
                    <span className="font-montserrat text-2xl md:text-3xl text-burgundy">+</span>
                  </div>
                  <p className="font-montserrat text-lg text-gray-700">years</p>
                </div>

                {/* Projects */}
                <div className="space-y-2">
                  <p className="font-montserrat text-sm uppercase tracking-wider text-gray-600 mb-4">
                    PROJECTS COMPLETED
                  </p>
                  <div className="counter-animation">
                    <span className="font-montserrat text-4xl md:text-5xl font-bold text-burgundy">
                      {counters.projects}
                    </span>
                    <span className="font-montserrat text-2xl md:text-3xl text-burgundy">+</span>
                  </div>
                  <p className="font-montserrat text-lg text-gray-700">properties</p>
                </div>

                {/* Clients */}
                <div className="space-y-2">
                  <p className="font-montserrat text-sm uppercase tracking-wider text-gray-600 mb-4">
                    SATISFIED CLIENTS
                  </p>
                  <div className="counter-animation">
                    <span className="font-montserrat text-4xl md:text-5xl font-bold text-burgundy">
                      {counters.clients}
                    </span>
                    <span className="font-montserrat text-2xl md:text-3xl text-burgundy">+</span>
                  </div>
                  <p className="font-montserrat text-lg text-gray-700">clients</p>
                </div>

                {/* Satisfaction */}
                <div className="space-y-2">
                  <p className="font-montserrat text-sm uppercase tracking-wider text-gray-600 mb-4">
                    SUCCESS RATE
                  </p>
                  <div className="counter-animation">
                    <span className="font-montserrat text-4xl md:text-5xl font-bold text-burgundy">
                      {counters.satisfaction}
                    </span>
                    <span className="font-montserrat text-2xl md:text-3xl text-burgundy">%</span>
                  </div>
                  <p className="font-montserrat text-lg text-gray-700">satisfaction</p>
                </div>

              </div>
            </div>
          </div>

          {/* Quote Section */}
          <div className={`text-center mb-16 slide-up-animation ${isVisible ? 'slide-up-visible' : ''}`}
               style={{ transitionDelay: '0.2s' }}>
            <blockquote className="max-w-3xl mx-auto">
              <p className="font-montserrat text-3xl md:text-4xl lg:text-5xl font-semibold text-burgundy mb-6 leading-tight">
                "Reputation is our most valuable asset."
              </p>
              <cite className="font-montserrat text-xl text-gray-600 not-italic">
                Welsh Companies FL, Inc.
              </cite>
            </blockquote>
            
            {/* CTA Button */}
            {/* <div className="mt-12">
              <button className="font-montserrat border-2 border-burgundy text-burgundy hover:bg-burgundy hover:text-white transition-all duration-300 px-8 py-3 text-lg font-medium">
                GET STARTED
              </button>
            </div> */}
          </div>

          {/* Image Section with Overlay CTA */}
          <div className={`relative overflow-hidden rounded-lg shadow-xl slide-up-animation ${isVisible ? 'slide-up-visible' : ''}`}
               style={{ transitionDelay: '0.4s' }}>
            
            {/* Background Image */}
            <div className="relative h-96 md:h-[500px]">
              <img 
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2053&q=80"
                alt="Luxury Real Estate Interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40"></div>
            </div>

            {/* Overlay Content */}
            <div className="absolute inset-0 flex items-center justify-center text-center">
              <div className="max-w-2xl px-6">
                <h3 className="font-montserrat text-3xl md:text-4xl font-medium text-white mb-6 leading-tight">
                  Your premium real estate partner awaits.
                </h3>
                <p className="font-montserrat text-lg text-white/90 mb-8">
                  Experience excellence in commercial real estate with Naples' most trusted name.
                </p>
                <button className="font-montserrat bg-transparent text-white border-2 border-white hover:bg-white hover:text-black transition-all duration-300 px-8 py-3 text-lg font-medium">
                  REACH OUT
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default CTASection;