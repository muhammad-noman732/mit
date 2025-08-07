import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Star, Quote, ChevronLeft, ChevronRight, Play } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  text: string;
  projectType: string;
  videoUrl?: string;
  companyLogo?: string;
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "CEO",
    company: "TechStart Inc.",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    rating: 5,
    text: "MIT Programmer delivered an exceptional e-commerce app that exceeded our expectations. The AI-powered recommendations increased our sales by 40% within the first month. Their attention to detail and technical expertise is outstanding.",
    projectType: "E-Commerce App",
    companyLogo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
  },
  {
    id: "2",
    name: "Dr. Michael Chen",
    role: "Chief Medical Officer",
    company: "HealthCare Plus",
    avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    rating: 5,
    text: "The telemedicine platform they built for us has revolutionized how we serve our patients. The AI diagnostic features are incredibly accurate, and the user experience is seamless. Highly recommended for healthcare solutions.",
    projectType: "Healthcare Platform",
    companyLogo: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
  },
  {
    id: "3",
    name: "Jennifer Martinez",
    role: "Product Manager",
    company: "FinanceFlow",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    rating: 5,
    text: "Working with MIT Programmer was a game-changer for our fintech startup. They delivered a robust, secure financial management app with beautiful UI/UX. The project was completed on time and within budget.",
    projectType: "FinTech App",
    companyLogo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
  },
  {
    id: "4",
    name: "Robert Thompson",
    role: "CTO",
    company: "EduTech Solutions",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    rating: 5,
    text: "The learning management app they developed has transformed our educational platform. The personalized AI learning paths and interactive features have significantly improved student engagement and learning outcomes.",
    projectType: "Education App",
    companyLogo: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
  },
  {
    id: "5",
    name: "Emily Davis",
    role: "Founder",
    company: "TravelSmart",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    rating: 5,
    text: "MIT Programmer created an amazing travel companion app for us. The AI-powered itinerary planning and local recommendations have made our users' travel experiences unforgettable. Exceptional work!",
    projectType: "Travel App",
    companyLogo: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
  }
];

export function AdvancedTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlay(false);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlay(false);
  };

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlay(false);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-20 bg-gradient-to-br from-primary-800 to-primary-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            What Our Clients Say
          </h2>
          <p className="text-gray-200 text-lg max-w-3xl mx-auto">
            Don't just take our word for it. Hear from the businesses we've helped transform with our mobile app development expertise.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Main Testimonial Card */}
          <Card className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white mb-8">
            <CardContent className="p-8 lg:p-12">
              <div className="flex flex-col lg:flex-row items-start gap-8">
                {/* Left side - Avatar and Company */}
                <div className="flex-shrink-0 text-center lg:text-left">
                  <div className="relative mb-4">
                    <Avatar className="w-20 h-20 mx-auto lg:mx-0">
                      <img src={currentTestimonial.avatar} alt={currentTestimonial.name} />
                    </Avatar>
                    {currentTestimonial.videoUrl && (
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-accent-orange rounded-full flex items-center justify-center cursor-pointer hover:bg-orange-600 transition-colors">
                        <Play size={12} className="text-white ml-0.5" />
                      </div>
                    )}
                  </div>
                  
                  <h3 className="font-bold text-lg">{currentTestimonial.name}</h3>
                  <p className="text-accent-orange font-medium">{currentTestimonial.role}</p>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{currentTestimonial.company}</p>
                  
                  {currentTestimonial.companyLogo && (
                    <img 
                      src={currentTestimonial.companyLogo} 
                      alt={`${currentTestimonial.company} logo`}
                      className="w-16 h-16 mx-auto lg:mx-0 rounded-lg object-cover opacity-80"
                    />
                  )}
                </div>

                {/* Right side - Testimonial Content */}
                <div className="flex-1">
                  <div className="mb-4">
                    <Quote className="text-accent-orange mb-4" size={32} />
                    <div className="flex mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={20} 
                          className={`${
                            i < currentTestimonial.rating 
                              ? 'text-yellow-400 fill-current' 
                              : 'text-gray-300'
                          }`} 
                        />
                      ))}
                    </div>
                  </div>
                  
                  <blockquote className="text-lg leading-relaxed mb-6">
                    "{currentTestimonial.text}"
                  </blockquote>
                  
                  <div className="inline-block px-3 py-1 bg-accent-orange bg-opacity-10 text-accent-orange rounded-full text-sm font-medium">
                    {currentTestimonial.projectType}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Controls */}
          <div className="flex justify-center items-center gap-4">
            <Button 
              variant="outline" 
              size="sm"
              onClick={prevTestimonial}
              className="bg-white bg-opacity-10 border-white border-opacity-30 text-white hover:bg-white hover:bg-opacity-20"
            >
              <ChevronLeft size={16} />
            </Button>
            
            {/* Dots Indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex 
                      ? 'bg-white' 
                      : 'bg-white bg-opacity-30 hover:bg-opacity-50'
                  }`}
                />
              ))}
            </div>
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={nextTestimonial}
              className="bg-white bg-opacity-10 border-white border-opacity-30 text-white hover:bg-white hover:bg-opacity-20"
            >
              <ChevronRight size={16} />
            </Button>
          </div>

          {/* Auto-play Toggle */}
          <div className="text-center mt-6">
            <button
              onClick={() => setIsAutoPlay(!isAutoPlay)}
              className="text-gray-300 hover:text-white text-sm transition-colors"
            >
              Auto-play: {isAutoPlay ? 'On' : 'Off'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}