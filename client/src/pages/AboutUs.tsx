import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { TeamPreview } from "@/components/sections/TeamPreview";
import { ArrowRight, Target, Eye, Award } from "lucide-react";

export default function AboutUs() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="gradient-primary text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">About MIT Programmer</h1>
              <p className="text-xl text-gray-200 leading-relaxed">
                We are a dedicated team of professionals committed to crafting premium mobile applications with cutting-edge UI and smart AI integrations. Our mission is to build solutions that impress and perform.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Our Story</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  Founded with the vision of bridging the gap between innovative technology and business success, MIT Programmer has grown from a small startup to a trusted partner for businesses worldwide. We specialize in creating mobile applications that not only look stunning but also drive real business results.
                </p>
                <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                  Our expertise spans across Flutter development, AI integration, UI/UX design, and comprehensive business consultancy. We believe in the power of technology to transform businesses and are committed to helping our clients achieve their goals.
                </p>
                <Button className="gradient-accent text-white">
                  Learn More <ArrowRight className="ml-2" size={16} />
                </Button>
              </div>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                  alt="Team working together" 
                  className="rounded-2xl shadow-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Values</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                These core principles guide everything we do and shape the way we work with our clients
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-accent-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Innovation</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  We constantly push the boundaries of what's possible, integrating the latest technologies to create cutting-edge solutions.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-accent-yellow w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Eye className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Quality</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Every project we deliver meets the highest standards of quality, from design aesthetics to performance optimization.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-primary-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Excellence</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  We strive for excellence in every aspect of our work, ensuring our clients receive exceptional value and results.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Preview */}
        <TeamPreview />
      </main>
      <Footer />
    </div>
  );
}
