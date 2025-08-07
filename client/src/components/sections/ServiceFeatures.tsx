import { Search, TrendingUp, Megaphone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ServiceFeatures() {
  const services = [
    {
      icon: Search,
      title: "Research Planning",
      description: "Strategic research and planning to ensure your app meets market demands and user expectations with data-driven insights.",
      gradient: "from-primary-800 to-primary-700",
      link: "/services/research"
    },
    {
      icon: TrendingUp,
      title: "Business Consultancy",
      description: "Expert consultation to optimize your business processes and technology stack for maximum efficiency and growth potential.",
      gradient: "from-accent-orange to-accent-yellow",
      link: "/services/consultancy"
    },
    {
      icon: Megaphone,
      title: "Business Promotion",
      description: "Comprehensive marketing strategies and promotional campaigns to increase visibility and drive user adoption for your applications.",
      gradient: "from-primary-700 to-accent-orange",
      link: "/services/promotion"
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Core Services</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">We provide comprehensive solutions to accelerate your business growth through innovative technology</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 p-8 rounded-2xl hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-2">
              <div className={`bg-gradient-to-r ${service.gradient} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">{service.description}</p>
              <Button variant="link" className="text-accent-orange hover:text-accent-yellow transition-colors p-0">
                Learn More <ArrowRight className="ml-2" size={16} />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
