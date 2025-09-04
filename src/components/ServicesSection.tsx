import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState, useRef } from "react";
import { 
  Building2, 
  Users, 
  Calculator, 
  Hammer, 
  Key, 
  TrendingUp 
} from "lucide-react";

const ServicesSection = () => {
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

  const services = [
    {
      icon: TrendingUp,
      title: "Asset Management",
      description: "Strategic oversight and optimization of your commercial real estate investments."
    },
    {
      icon: Building2,
      title: "Property Management",
      description: "Comprehensive management services for all types of commercial properties."
    },
    {
      icon: Users,
      title: "Tenant Relations",
      description: "Building and maintaining strong relationships with tenants for mutual success."
    },
    {
      icon: Calculator,
      title: "Accounting",
      description: "Professional financial management and reporting for your properties."
    },
    {
      icon: Hammer,
      title: "Development & Architecture",
      description: "Complete development and architectural services for commercial projects."
    },
    {
      icon: Key,
      title: "Brokerage & Leasing",
      description: "Expert brokerage and leasing services for optimal property utilization."
    }
  ];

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
        
        .service-card {
          transition: all 0.3s ease-out;
        }
        
        .service-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(105, 22, 29, 0.1);
        }
        
        .icon-container {
          transition: all 0.3s ease-out;
        }
        
        .service-card:hover .icon-container {
          transform: scale(1.05);
          background-color: rgba(105, 22, 29, 0.1);
        }
        
        .service-card:hover .service-icon {
          color: #69161d;
        }
      `}</style>

      <section id="services" className="py-20 bg-gray-50" ref={elementRef}>
        <div className="container mx-auto px-6">
          <div className={`text-center mb-16 slide-up-animation ${
            isVisible ? "slide-up-visible" : ""
          }`}>
            <h2 className="font-montserrat text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              All Your{" "}
              <span className="text-burgundy">Commercial Real Estate</span>{" "}
              Needs Are Covered
            </h2>
            <div className="w-24 h-1 bg-burgundy mx-auto mt-6 rounded-full"></div>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card 
                  key={index} 
                  className={`border-0 shadow-md service-card bg-white slide-up-animation ${
                    isVisible ? "slide-up-visible" : ""
                  }`}
                  style={{ transitionDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-8 text-center">
                    <div className="mb-6">
                      <div className="icon-container w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
                        <IconComponent className="service-icon w-8 h-8 text-gray-600" />
                      </div>
                    </div>
                    
                    <h3 className="font-montserrat text-xl font-semibold text-gray-800 mb-4">
                      {service.title}
                    </h3>
                    
                    <p className="font-montserrat text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Learn More Button */}
          <div className={`text-center slide-up-animation ${
            isVisible ? "slide-up-visible" : ""
          }`} style={{ transitionDelay: '0.8s' }}>
            <button className="font-montserrat bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 px-8 py-3 text-lg font-medium hover:shadow-glow">
              LEARN MORE
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesSection;