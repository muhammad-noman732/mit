import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { 
  MessageSquare, 
  Search, 
  Palette, 
  Code, 
  TestTube, 
  Rocket,
  CheckCircle,
  ArrowRight
} from "lucide-react";

export default function WorkProcess() {
  const processSteps = [
    {
      icon: MessageSquare,
      title: "Discovery & Consultation",
      description: "We start by understanding your business goals, target audience, and project requirements through detailed discussions and analysis.",
      duration: "1-2 weeks",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Search,
      title: "Research & Planning",
      description: "Comprehensive market research, competitor analysis, and strategic planning to ensure your app's success in the marketplace.",
      duration: "1-2 weeks",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Creating intuitive, beautiful designs that provide exceptional user experiences while maintaining your brand identity.",
      duration: "2-3 weeks",
      color: "from-pink-500 to-rose-500"
    },
    {
      icon: Code,
      title: "Development",
      description: "Building your app with clean, scalable code using the latest technologies and best practices for optimal performance.",
      duration: "4-8 weeks",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: TestTube,
      title: "Testing & QA",
      description: "Rigorous testing across multiple devices and scenarios to ensure your app is bug-free and performs flawlessly.",
      duration: "1-2 weeks",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Rocket,
      title: "Launch & Deployment",
      description: "Smooth deployment to app stores with ongoing support to ensure successful launch and user adoption.",
      duration: "1 week",
      color: "from-violet-500 to-purple-500"
    }
  ];

  const comparison = [
    {
      feature: "Project Timeline",
      us: "Transparent milestone-based approach",
      others: "Vague timelines with delays"
    },
    {
      feature: "Communication",
      us: "Regular updates and direct access",
      others: "Limited communication channels"
    },
    {
      feature: "Quality Assurance",
      us: "Comprehensive testing at each stage",
      others: "Testing only at the end"
    },
    {
      feature: "Post-Launch Support",
      us: "Ongoing maintenance and updates",
      others: "Limited or expensive support"
    },
    {
      feature: "Code Quality",
      us: "Clean, documented, scalable code",
      others: "Quick fixes and technical debt"
    },
    {
      feature: "AI Integration",
      us: "Native AI capabilities and optimization",
      others: "Basic or no AI features"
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
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">Our Work Process</h1>
              <p className="text-xl text-gray-200 leading-relaxed">
                A proven methodology that ensures successful project delivery from concept to launch and beyond.
              </p>
            </div>
          </div>
        </section>

        {/* Process Steps */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-8">
                {processSteps.map((step, index) => (
                  <div key={index} className="flex items-start space-x-6">
                    <div className={`bg-gradient-to-r ${step.color} w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <step.icon className="text-white" size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{step.title}</h3>
                        <span className="text-sm font-medium text-accent-orange bg-accent-orange/10 px-3 py-1 rounded-full">
                          {step.duration}
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{step.description}</p>
                      {index < processSteps.length - 1 && (
                        <div className="mt-6 flex justify-center">
                          <ArrowRight className="text-gray-300 dark:text-gray-600" size={20} />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Why Choose Our Process?</h2>
                <p className="text-xl text-gray-600 dark:text-gray-300">
                  See how our approach compares to traditional development methods
                </p>
              </div>

              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gradient-to-r from-primary-800 to-primary-700 text-white">
                        <tr>
                          <th className="px-6 py-4 text-left font-semibold">Feature</th>
                          <th className="px-6 py-4 text-left font-semibold">MIT Programmer</th>
                          <th className="px-6 py-4 text-left font-semibold">Others</th>
                        </tr>
                      </thead>
                      <tbody>
                        {comparison.map((item, index) => (
                          <tr key={index} className={index % 2 === 0 ? "bg-gray-50 dark:bg-gray-800" : "bg-white dark:bg-gray-900"}>
                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{item.feature}</td>
                            <td className="px-6 py-4 text-green-600 dark:text-green-400">
                              <div className="flex items-center">
                                <CheckCircle size={16} className="mr-2" />
                                {item.us}
                              </div>
                            </td>
                            <td className="px-6 py-4 text-gray-500 dark:text-gray-400">{item.others}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Ready to Start Your Project?</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                Let's discuss your requirements and show you how our proven process can bring your app idea to life.
              </p>
              <a 
                href="/contact" 
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-accent-orange to-accent-yellow text-white rounded-xl hover:shadow-xl transition-all duration-300 font-semibold text-lg"
              >
                Get Started Today
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
