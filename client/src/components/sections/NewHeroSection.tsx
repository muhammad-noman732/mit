import { Button } from "../ui/button";
import { ArrowRight, Play, Star, Users, Trophy, Zap } from "lucide-react";

export function NewHeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-blue-200 to-purple-200 dark:from-blue-800 dark:to-purple-800 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-br from-orange-200 to-pink-200 dark:from-orange-800 dark:to-pink-800 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float-delay"></div>
        <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-gradient-to-br from-green-200 to-blue-200 dark:from-green-800 dark:to-blue-800 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float-delay-2"></div>
      </div>

      <div className="relative container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-orange-100 dark:bg-orange-900/30 rounded-full text-orange-600 dark:text-orange-400 text-sm font-medium">
              <Star className="w-4 h-4 mr-2" />
              #1 Mobile App Development Company
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                Transform Your
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
                  Business Ideas
                </span>
                Into Reality
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl">
                We create stunning mobile applications and web solutions that drive growth, engage users, and deliver exceptional business results. From concept to launch, we're your trusted development partner.
              </p>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8">
              <div className="flex items-center space-x-2">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">500+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Happy Clients</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">1000+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Projects Done</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">5+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Years Experience</div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-accent-orange hover:bg-orange-600 text-white px-8 py-3 text-lg group">
                Get Started Today
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" className="px-8 py-3 text-lg group border-gray-300 dark:border-gray-600">
                <Play className="mr-2 w-5 h-5" />
                Watch Demo
              </Button>
            </div>
          </div>

          {/* Right Content - Mobile App Mockups */}
          <div className="relative">
            <div className="relative w-full max-w-2xl mx-auto">
              {/* Central Hero Device */}
              <div className="relative z-20 mx-auto w-72">
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=600" 
                    alt="Main App Mockup"
                    className="w-full h-auto rounded-3xl shadow-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-3xl"></div>
                </div>
              </div>

              {/* VPN App - Top Right (Green Theme) */}
              <div className="absolute -top-8 -right-12 z-10 transform rotate-12 animate-float">
                <div className="w-48 bg-green-500 rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-8 h-8 bg-white/20 rounded-lg"></div>
                    <div className="w-6 h-6 bg-white/20 rounded-full"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 bg-white/30 rounded w-3/4"></div>
                    <div className="h-2 bg-white/20 rounded w-1/2"></div>
                  </div>
                  <div className="mt-6 flex justify-center">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                      <div className="w-8 h-8 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <p className="text-white text-xs text-center mt-2 font-medium">VPN Protection</p>
                </div>
              </div>

              {/* E-commerce App - Bottom Right (Pink/Orange Theme) */}
              <div className="absolute bottom-0 -right-16 z-10 transform -rotate-6 animate-float-delay">
                <div className="w-52 bg-gradient-to-br from-pink-500 to-orange-500 rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-8 h-8 bg-white/20 rounded-lg"></div>
                    <div className="w-6 h-6 bg-white/20 rounded-full"></div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="aspect-square bg-white/20 rounded-lg"></div>
                    <div className="aspect-square bg-white/20 rounded-lg"></div>
                    <div className="aspect-square bg-white/20 rounded-lg"></div>
                    <div className="aspect-square bg-white/20 rounded-lg"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 bg-white/30 rounded w-full"></div>
                    <div className="h-2 bg-white/20 rounded w-2/3"></div>
                  </div>
                  <p className="text-white text-xs text-center mt-2 font-medium">E-Commerce</p>
                </div>
              </div>

              {/* Business Analytics - Center Left (Orange/Red Theme) */}
              <div className="absolute top-20 -left-20 z-10 transform rotate-6 animate-float-delay-2">
                <div className="w-56 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-8 h-8 bg-white/20 rounded-lg"></div>
                    <div className="w-6 h-6 bg-white/20 rounded-full"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-24 bg-white/20 rounded-lg flex items-end p-2">
                      <div className="flex items-end space-x-1 w-full">
                        <div className="w-4 h-8 bg-white/40 rounded"></div>
                        <div className="w-4 h-12 bg-white/60 rounded"></div>
                        <div className="w-4 h-6 bg-white/40 rounded"></div>
                        <div className="w-4 h-16 bg-white/80 rounded"></div>
                        <div className="w-4 h-10 bg-white/50 rounded"></div>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <div className="space-y-1">
                        <div className="h-2 bg-white/30 rounded w-12"></div>
                        <div className="h-3 bg-white/50 rounded w-16"></div>
                      </div>
                      <div className="space-y-1">
                        <div className="h-2 bg-white/30 rounded w-12"></div>
                        <div className="h-3 bg-white/50 rounded w-16"></div>
                      </div>
                    </div>
                  </div>
                  <p className="text-white text-xs text-center mt-2 font-medium">Analytics</p>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute top-10 left-10 w-4 h-4 bg-blue-400 rounded-full animate-float"></div>
              <div className="absolute bottom-20 left-4 w-6 h-6 bg-orange-400 rounded-full animate-float-delay"></div>
              <div className="absolute top-32 right-4 w-3 h-3 bg-green-400 rounded-full animate-float-delay-2"></div>
            </div>
          </div>
        </div>

        {/* Features Preview */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Our Features
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <img 
                src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Mobile App Development"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Mobile App Development
              </h4>
              <p className="text-gray-600 dark:text-gray-300">
                Native and cross-platform mobile applications built with cutting-edge technology.
              </p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Web Development"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Web Development
              </h4>
              <p className="text-gray-600 dark:text-gray-300">
                Responsive websites and web applications that deliver exceptional user experiences.
              </p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="UI/UX Design"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                UI/UX Design
              </h4>
              <p className="text-gray-600 dark:text-gray-300">
                Beautiful, intuitive designs that enhance user engagement and satisfaction.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}