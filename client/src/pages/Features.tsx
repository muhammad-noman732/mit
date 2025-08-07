import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Smartphone, 
  Bot, 
  Palette, 
  Shield, 
  Zap, 
  Globe, 
  Code, 
  LineChart,
  Users,
  Clock,
  Award,
  HeartHandshake
} from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Smartphone,
      title: "Cross-Platform Development",
      description: "Build once, deploy everywhere. Our Flutter expertise ensures your app works perfectly on both iOS and Android platforms.",
      gradient: "from-primary-800 to-primary-700"
    },
    {
      icon: Bot,
      title: "AI Integration",
      description: "Smart AI-powered features that enhance user experience, from chatbots to predictive analytics and machine learning.",
      gradient: "from-accent-orange to-accent-yellow"
    },
    {
      icon: Palette,
      title: "Modern UI/UX Design",
      description: "Stunning, intuitive interfaces that captivate users and drive engagement with pixel-perfect design aesthetics.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Shield,
      title: "Security & Privacy",
      description: "Enterprise-grade security measures to protect your data and ensure compliance with international standards.",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "Lightning-fast apps with optimized code, efficient memory usage, and smooth animations for the best user experience.",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      icon: Globe,
      title: "Global Scalability",
      description: "Apps built to scale globally with multi-language support, cloud integration, and international best practices.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Code,
      title: "Clean Code Architecture",
      description: "Maintainable, scalable code following industry best practices and modern software development principles.",
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      icon: LineChart,
      title: "Analytics & Insights",
      description: "Comprehensive analytics integration to track user behavior, app performance, and business metrics.",
      gradient: "from-red-500 to-pink-500"
    },
    {
      icon: Users,
      title: "User Management",
      description: "Robust user authentication, profile management, and role-based access control systems.",
      gradient: "from-teal-500 to-green-500"
    },
    {
      icon: Clock,
      title: "Real-time Features",
      description: "Live updates, real-time messaging, push notifications, and instant data synchronization.",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: Award,
      title: "Quality Assurance",
      description: "Rigorous testing processes including unit tests, integration tests, and comprehensive QA protocols.",
      gradient: "from-violet-500 to-purple-500"
    },
    {
      icon: HeartHandshake,
      title: "24/7 Support",
      description: "Ongoing maintenance, updates, and dedicated support to ensure your app continues to perform optimally.",
      gradient: "from-pink-500 to-rose-500"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="gradient-primary text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">Our Features</h1>
              <p className="text-xl text-gray-200 leading-relaxed">
                Discover the comprehensive features and capabilities that make MIT Programmer the perfect choice for your mobile app development needs.
              </p>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-2">
                  <CardContent className="p-8">
                    <div className={`bg-gradient-to-r ${feature.gradient} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <feature.icon className="text-white" size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Ready to Get Started?</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                Let's discuss how these features can transform your business and create an exceptional mobile experience for your users.
              </p>
              <a 
                href="/contact" 
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-accent-orange to-accent-yellow text-white rounded-xl hover:shadow-xl transition-all duration-300 font-semibold text-lg"
              >
                Start Your Project
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
