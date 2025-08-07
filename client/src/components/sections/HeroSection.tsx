import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, Smartphone } from "lucide-react";

export function HeroSection() {
  return (
    <section className="gradient-primary text-white py-20 lg:py-32 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent-orange rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-yellow rounded-full filter blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Accelerate your <span className="text-accent-orange">APPs</span> with <span className="text-accent-yellow">AI</span>
            </h1>
            <p className="text-xl lg:text-2xl mb-8 text-gray-200 leading-relaxed">
              We craft premium mobile apps with cutting-edge UI and smart AI integrations — built to impress and perform
            </p>
            
            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button size="lg" className="gradient-accent text-white hover:shadow-xl transition-all duration-300 text-lg px-8 py-4">
                Explore Now
                <ArrowRight className="ml-2" size={20} />
              </Button>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white hover:text-primary-800 transition-all duration-300 text-lg px-8 py-4">
                  Contact Us
                </Button>
              </Link>
            </div>

            {/* Statistics */}
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-accent-yellow">99%</div>
                <div className="text-sm text-gray-300">Genuine repeat customers</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-accent-orange">98%</div>
                <div className="text-sm text-gray-300">Trusted</div>
              </div>
            </div>
          </div>

          {/* Right Side - Mobile Mockups */}
          <div className="relative">
            <div className="relative flex justify-center items-center">
              {/* Main phone mockup */}
              <img 
                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=800" 
                alt="Mobile App Mockup" 
                className="w-64 h-auto rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500" 
              />
              
              {/* Floating secondary mockup */}
              <div className="absolute -top-8 -left-8 w-48">
                <img 
                  src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=600" 
                  alt="Secondary Mobile Mockup" 
                  className="rounded-2xl shadow-xl transform -rotate-12 hover:-rotate-6 transition-transform duration-500" 
                />
              </div>
              
              {/* Floating elements */}
              <div className="absolute top-1/4 -right-8 bg-accent-orange/20 backdrop-blur-sm rounded-xl p-3 transform rotate-12 animate-bounce">
                <Bot className="text-accent-orange" size={24} />
              </div>
              <div className="absolute bottom-1/4 -left-4 bg-accent-yellow/20 backdrop-blur-sm rounded-xl p-3 transform -rotate-12 animate-pulse">
                <Smartphone className="text-accent-yellow" size={24} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
