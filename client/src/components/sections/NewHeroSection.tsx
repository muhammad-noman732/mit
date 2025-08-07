import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

export function NewHeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 pt-20 pb-16 lg:pt-24 lg:pb-20">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <div className="inline-flex items-center px-4 py-2 bg-accent-orange bg-opacity-10 text-accent-orange rounded-full text-sm font-medium mb-6">
              Free lifetime updates on premium apps
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Accelerate your 
              <span className="text-gray-900 dark:text-white block">APPs with AI</span>
            </h1>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed max-w-xl">
              We craft premium mobile apps with cutting-edge UI and smart AI integrations — built to impress and perform
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-start mb-12">
              <Button 
                size="lg" 
                className="bg-accent-orange hover:bg-orange-600 text-white font-semibold px-8 py-3"
              >
                <Play className="mr-2" size={20} />
                Explore More
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="border-gray-300 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 font-semibold px-8 py-3"
              >
                Contact Us
              </Button>
            </div>
          </div>
          
          <div className="relative">
            {/* Mobile App Mockups Layout */}
            <div className="relative h-[500px] w-full">
              {/* VPN App Group - Top Right */}
              <div className="absolute top-0 right-0 z-30">
                <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-3xl p-6 relative">
                  <div className="text-xs font-medium text-green-800 mb-2">Privexa VPN</div>
                  <div className="flex space-x-3">
                    <div className="w-16 h-28 bg-green-700 rounded-xl relative shadow-lg">
                      <div className="w-full h-4 bg-green-800 rounded-t-xl"></div>
                      <div className="p-2 space-y-1">
                        <div className="w-8 h-1 bg-green-300 rounded"></div>
                        <div className="w-6 h-1 bg-green-300 rounded"></div>
                        <div className="w-10 h-1 bg-green-300 rounded"></div>
                      </div>
                    </div>
                    <div className="w-20 h-32 bg-white rounded-xl shadow-lg relative">
                      <div className="w-full h-6 bg-gray-100 rounded-t-xl"></div>
                      <div className="p-2 space-y-1">
                        <div className="w-12 h-12 bg-green-500 rounded-full mx-auto"></div>
                        <div className="w-8 h-1 bg-gray-300 rounded mx-auto"></div>
                        <div className="w-6 h-1 bg-gray-300 rounded mx-auto"></div>
                      </div>
                    </div>
                    <div className="w-16 h-28 bg-gray-100 rounded-xl shadow-lg">
                      <div className="w-full h-4 bg-gray-200 rounded-t-xl"></div>
                      <div className="p-2 space-y-1">
                        <div className="w-8 h-1 bg-gray-300 rounded"></div>
                        <div className="w-6 h-1 bg-gray-300 rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* E-commerce App Group - Bottom Right */}
              <div className="absolute bottom-0 right-8 z-20">
                <div className="bg-gradient-to-br from-orange-100 to-pink-100 rounded-3xl p-6 relative">
                  <div className="flex space-x-3">
                    <div className="w-20 h-32 bg-white rounded-xl shadow-lg relative">
                      <div className="w-full h-6 bg-orange-500 rounded-t-xl"></div>
                      <div className="p-2 space-y-1">
                        <div className="w-12 h-8 bg-orange-200 rounded mx-auto"></div>
                        <div className="grid grid-cols-2 gap-1">
                          <div className="w-6 h-6 bg-gray-200 rounded"></div>
                          <div className="w-6 h-6 bg-gray-200 rounded"></div>
                          <div className="w-6 h-6 bg-gray-200 rounded"></div>
                          <div className="w-6 h-6 bg-gray-200 rounded"></div>
                        </div>
                      </div>
                    </div>
                    <div className="w-20 h-32 bg-pink-50 rounded-xl shadow-lg">
                      <div className="w-full h-6 bg-pink-200 rounded-t-xl"></div>
                      <div className="p-2 space-y-1">
                        <div className="grid grid-cols-2 gap-1">
                          <div className="w-6 h-6 bg-pink-200 rounded"></div>
                          <div className="w-6 h-6 bg-pink-200 rounded"></div>
                          <div className="w-6 h-6 bg-pink-200 rounded"></div>
                          <div className="w-6 h-6 bg-pink-200 rounded"></div>
                        </div>
                      </div>
                    </div>
                    <div className="w-20 h-32 bg-white rounded-xl shadow-lg">
                      <div className="w-full h-6 bg-gray-100 rounded-t-xl"></div>
                      <div className="p-2 space-y-1">
                        <div className="w-12 h-4 bg-gray-200 rounded mx-auto"></div>
                        <div className="space-y-1">
                          <div className="w-8 h-1 bg-gray-300 rounded"></div>
                          <div className="w-6 h-1 bg-gray-300 rounded"></div>
                          <div className="w-10 h-1 bg-gray-300 rounded"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Business/Analytics Apps - Center Left */}
              <div className="absolute bottom-12 left-0 z-10">
                <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl p-4 text-white">
                  <div className="text-xs font-medium mb-2">AI Business Intelligence</div>
                  <div className="flex space-x-2">
                    <div className="w-16 h-24 bg-orange-700 rounded-lg shadow-lg">
                      <div className="w-full h-3 bg-orange-800 rounded-t-lg"></div>
                      <div className="p-1">
                        <div className="w-8 h-8 bg-orange-300 rounded mx-auto mb-1"></div>
                        <div className="space-y-0.5">
                          <div className="w-6 h-0.5 bg-orange-300 rounded"></div>
                          <div className="w-4 h-0.5 bg-orange-300 rounded"></div>
                        </div>
                      </div>
                    </div>
                    <div className="w-16 h-24 bg-black rounded-lg shadow-lg">
                      <div className="w-full h-3 bg-gray-800 rounded-t-lg"></div>
                      <div className="p-1">
                        <div className="grid grid-cols-2 gap-0.5">
                          <div className="w-3 h-3 bg-orange-500 rounded"></div>
                          <div className="w-3 h-3 bg-gray-700 rounded"></div>
                          <div className="w-3 h-3 bg-gray-700 rounded"></div>
                          <div className="w-3 h-3 bg-orange-500 rounded"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating 3D Icon */}
              <div className="absolute top-24 left-16 z-20">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl shadow-xl transform rotate-12 animate-bounce">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-8 h-8 bg-white rounded-lg opacity-80"></div>
                  </div>
                </div>
              </div>

              {/* Background Decoration */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-pink-50 dark:from-orange-900/20 dark:to-pink-900/20 rounded-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* "Our Features" Section */}
      <div className="container mx-auto px-4 mt-20">
        <div className="text-center mb-12">
          <div className="text-accent-orange text-sm font-medium uppercase tracking-wide mb-2">... OUR FEATURES</div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
            Together, we are creating a <span className="text-accent-orange">Bright Future</span>
          </h2>
        </div>
        
        {/* Features with Images */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
              alt="Development Process" 
              className="w-full h-48 object-cover rounded-lg shadow-lg"
            />
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
              alt="AI Integration" 
              className="w-full h-48 object-cover rounded-lg shadow-lg"
            />
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
              alt="Team Collaboration" 
              className="w-full h-48 object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
        
        {/* Feature Icons and Descriptions */}
        <div className="grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <div className="w-8 h-8 bg-purple-500 rounded-lg"></div>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Work organization</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">A business consultant provides expert advice and guidance to businesses on various aspects</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <div className="w-8 h-8 bg-blue-500 rounded-lg"></div>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Strategy Development</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Business can play a crucial role by offering expert advice and guidance to companies</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <div className="w-8 h-8 bg-orange-500 rounded-lg"></div>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Data analytics</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Business consultants provide invaluable expertise to businesses, assisting them with strategic advice</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <div className="w-8 h-8 bg-yellow-500 rounded-lg"></div>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Business Intelligence</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Through deep understanding of industry trends and best practices, consultants empower organizations</p>
          </div>
        </div>
      </div>
    </section>
  );
}