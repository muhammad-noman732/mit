import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Cloud, 
  CreditCard, 
  Share2, 
  BarChart3, 
  Bell, 
  Plug,
  CheckCircle,
  ArrowRight,
  Smartphone,
  Globe,
  Lock
} from "lucide-react";
import { INTEGRATION_SERVICES } from "@/lib/constants";

export default function PageIntegration() {
  const getIcon = (iconName: string) => {
    const icons: Record<string, any> = {
      api: Plug,
      payment: CreditCard,
      social: Share2,
      cloud: Cloud,
      analytics: BarChart3,
      notifications: Bell
    };
    return icons[iconName] || Plug;
  };

  const benefits = [
    {
      icon: Smartphone,
      title: "Seamless User Experience",
      description: "All integrations work together to provide a smooth, unified experience for your users."
    },
    {
      icon: Globe,
      title: "Global Compatibility",
      description: "Our integrations support international standards and work across different regions."
    },
    {
      icon: Lock,
      title: "Security First",
      description: "All integrations follow industry security standards and best practices for data protection."
    }
  ];

  const processSteps = [
    "Requirements Analysis",
    "Integration Planning", 
    "API Configuration",
    "Testing & Validation",
    "Deployment & Monitoring"
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="gradient-primary text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">Page Integration Services</h1>
              <p className="text-xl text-gray-200 leading-relaxed">
                Seamlessly connect your mobile app with third-party services, APIs, and platforms to enhance functionality and user experience.
              </p>
            </div>
          </div>
        </section>

        {/* Integration Services */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Integration Capabilities</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                We specialize in integrating various services and platforms to create comprehensive mobile solutions
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {INTEGRATION_SERVICES.map((service, index) => {
                const IconComponent = getIcon(service.icon);
                return (
                  <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-2">
                    <CardContent className="p-8 text-center">
                      <div className="bg-gradient-to-r from-accent-orange to-accent-yellow w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                        <IconComponent className="text-white" size={24} />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{service.title}</h3>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{service.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Why Integration Matters</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Proper integration strategies enhance functionality and provide superior user experiences
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="text-center">
                  <div className="bg-gradient-to-r from-primary-800 to-primary-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <benefit.icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{benefit.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Our Integration Process</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                A systematic approach to ensure successful and secure integrations
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="flex flex-wrap justify-center gap-4">
                {processSteps.map((step, index) => (
                  <div key={index} className="flex items-center">
                    <div className="bg-accent-orange text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <span className="ml-3 text-gray-900 dark:text-white font-medium">{step}</span>
                    {index < processSteps.length - 1 && (
                      <ArrowRight className="mx-4 text-gray-400" size={20} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 gradient-primary text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Ready to Integrate?</h2>
              <p className="text-xl text-gray-200 mb-8">
                Let's discuss your integration requirements and create a comprehensive solution for your mobile app.
              </p>
              <Button className="gradient-accent text-white hover:shadow-xl transition-all duration-300 text-lg px-8 py-4">
                Start Integration Project
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
