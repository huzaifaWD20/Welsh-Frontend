import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import heroImage1 from "@/assets/hero-conference-room.jpg";
import heroImage2 from "@/assets/office-a-building.jpeg";
import heroImage3 from "@/assets/office-b-building.jpeg";

const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Slideshow data
  const slides = [
    {
      image: heroImage1,
      title: "Exceptional Commercial Properties",
      subtitle: "Premium office spaces and retail locations",
      description: "Discover premier commercial real estate opportunities in Naples, Florida"
    },
    {
      image: heroImage2,
      title: "Strategic Investment Solutions",
      subtitle: "Building wealth through real estate",
      description: "Professional property management and development services"
    },
    {
      image: heroImage3,
      title: "Modern Business Centers",
      subtitle: "Where innovation meets opportunity",
      description: "State-of-the-art facilities designed for success"
    }
  ];

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    
    // Trigger load animation
    setTimeout(() => setIsLoaded(true), 100);
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-advance slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const scrollToNext = () => {
    const nextSection = document.getElementById('about');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Images with Parallax */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transition-transform duration-700"
              style={{ 
                backgroundImage: `url(${slide.image})`,
                transform: `translateY(${scrollY * 0.3}px) scale(1.05)`
              }}
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        ))}

        {/* Content */}
        <div className={`relative z-10 container mx-auto px-6 text-center transform transition-all duration-1000 ${
          isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          <div className="max-w-4xl mx-auto mt-24 text-white">
            {/* Main Content with Slide Animation */}
            <div className="relative h-80 flex items-center justify-center">
              {slides.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 ${
                    index === currentSlide 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-10'
                  }`}
                >
                  <h1 className="font-montserrat text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                    {slide.title}
                  </h1>
                  
                  <h2 className="font-montserrat text-xl md:text-2xl font-semibold text-white/90 mb-4">
                    {slide.subtitle}
                  </h2>
                  
                  <p className="font-montserrat text-lg text-white/80 max-w-2xl mx-auto mb-8 font-light">
                    {slide.description}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className={`transform transition-all duration-1000 delay-500 ${
              isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}>
              <Button
                onClick={scrollToNext}
                variant="outline"
                className="font-montserrat bg-transparent border-2 border-white text-white hover:bg-white hover:text-black transition-all duration-300 px-8 py-3 text-lg font-medium rounded-none group"
              >
                DISCOVER
                <ChevronDown className="ml-2 h-4 w-4 transform group-hover:translate-y-1 transition-transform duration-300" />
              </Button>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-white scale-125' 
                  : 'bg-white/50 hover:bg-amber-200'
              }`}
            />
          ))}
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 z-20">
          <div 
            className="h-full bg-gradient-to-r from-amber-200 to-amber-300 transition-all duration-300"
            style={{ 
              width: `${((currentSlide + 1) / slides.length) * 100}%` 
            }}
          />
        </div>
      </section>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap');
        
        .font-montserrat {
          font-family: 'Montserrat', sans-serif;
        }
        
        @keyframes slideUp {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        .animate-slide-up {
          animation: slideUp 1s ease-out forwards;
        }
      `}</style>
    </>
  );
};

export default HeroSection;