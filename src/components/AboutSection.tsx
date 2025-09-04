import { Button } from "@/components/ui/button";
import { useEffect, useState, useRef } from "react";
import welshLogo from "@/assets/welsh-logo-removebg.png";
import officeBuilding from "@/assets/work-1.jpeg"; // Example image, replace with actual

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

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
        
        .slide-up-animation {
          transform: translateY(50px);
          opacity: 0;
          transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        .slide-up-visible {
          transform: translateY(0);
          opacity: 1;
        }
      `}</style>

      <section id="about" className="py-20 bg-gray-50" ref={elementRef}>
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Column - Content */}
            <div className="space-y-8">
              {/* Captivating Headline */}
              <div className={`slide-up-animation ${isVisible ? 'slide-up-visible' : ''}`}
                   style={{ transitionDelay: '0.1s' }}>
                <h2 className="font-montserrat text-4xl md:text-5xl lg:text-6xl font-bold text-burgundy leading-tight">
                  Built to endure, crafted to enjoy.
                </h2>
              </div>

              {/* Logo */}
              <div className={`slide-up-animation ${isVisible ? 'slide-up-visible' : ''}`}
                   style={{ transitionDelay: '0.2s' }}>
                <div className="flex items-center">
                  <img 
                    src={welshLogo} 
                    alt="Welsh Companies FL" 
                    className="h-16 w-16 mr-4 transition-transform duration-300 hover:scale-110" 
                  />
                  {/* <div className="w-12 h-px bg-burgundy"></div> */}
                </div>
              </div>

              {/* Description Text */}
              <div className="space-y-6">
                <p className={`font-montserrat text-lg md:text-xl text-burgundy leading-relaxed slide-up-animation ${isVisible ? 'slide-up-visible' : ''}`}
                   style={{ transitionDelay: '0.3s' }}>
                  We provide property investors and tenants with consistent excellence in 
                  <span className="font-semibold"> Commercial Real Estate</span>, 
                  and have the reputation to prove it.
                </p>

                <p className={`font-montserrat text-base md:text-lg text-gray-600 leading-relaxed slide-up-animation ${isVisible ? 'slide-up-visible' : ''}`}
                  style={{ transitionDelay: '0.4s' }}>
                  Our complete Commercial Real Estate services includes{' '}
                  <span className="text-burgundy font-medium hover:text-opacity-80 transition-colors duration-300">
                    property management, leasing, land sales, development, and brokerage services
                  </span>{' '}for retail, office, industrial, and specialty centers throughout Lee and Collier counties. 
                  Welsh Companies FL, Inc. is based in Naples, Florida.
                </p>
              </div>

              {/* CTA Button */}
              <div className={`slide-up-animation ${isVisible ? 'slide-up-visible' : ''}`}
                   style={{ transitionDelay: '0.5s' }}>
                <button className="font-montserrat text-burgundy font-medium text-lg border-b-2 border-burgundy pb-1 hover:border-opacity-60 transition-all duration-300 group">
                  SEE OUR WORK
                  <span className="inline-block ml-2 transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                </button>
              </div>
            </div>

            {/* Right Column - Visual Element */}
            <div className={`hidden lg:block slide-up-animation ${isVisible ? 'slide-up-visible' : ''}`}
                style={{ transitionDelay: '0.6s' }}>
              <div className="relative">
                <img 
                  src={officeBuilding} // or import your preferred image
                  alt="Commercial Real Estate Property"
                  className="w-full h-96 object-cover rounded-lg shadow-lg"
                />
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-burgundy opacity-10 rounded-full blur-xl"></div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default AboutSection;