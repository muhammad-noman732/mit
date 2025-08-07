import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  Rocket, 
  Bell, 
  Star, 
  Clock, 
  ArrowRight,
  Smartphone,
  Bot,
  Zap
} from "lucide-react";

export default function ComingSoon() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const mutation = useMutation({
    mutationFn: async (email: string) => {
      const response = await apiRequest("POST", "/api/newsletter", { email });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "You'll be notified when we launch new features.",
      });
      setEmail("");
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to subscribe. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    mutation.mutate(email);
  };

  const upcomingFeatures = [
    {
      icon: Bot,
      title: "Advanced AI Assistant",
      description: "Intelligent AI-powered assistant for app development guidance and code optimization.",
      status: "In Development"
    },
    {
      icon: Smartphone,
      title: "Cross-Platform Templates",
      description: "Ready-to-use templates for various industries with customizable components.",
      status: "Coming Q2 2025"
    },
    {
      icon: Zap,
      title: "Real-time Collaboration",
      description: "Live collaboration tools for teams to work together on app development projects.",
      status: "Coming Q3 2025"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="gradient-primary text-white py-20 lg:py-32 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent-orange rounded-full filter blur-3xl"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-yellow rounded-full filter blur-3xl"></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-full p-6">
                  <Rocket className="text-accent-orange" size={48} />
                </div>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                Exciting New Features <span className="text-accent-orange">Coming Soon</span>
              </h1>
              
              <p className="text-xl lg:text-2xl mb-8 text-gray-200 leading-relaxed">
                We're working on revolutionary features that will transform how you build and deploy mobile applications
              </p>

              {/* Countdown or Timeline */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-12 max-w-2xl mx-auto">
                <div className="flex items-center justify-center mb-4">
                  <Clock className="text-accent-yellow mr-2" size={24} />
                  <span className="text-lg font-semibold">Launching Soon</span>
                </div>
                <p className="text-gray-200">
                  Be the first to experience our groundbreaking new features. Get notified when they're available!
                </p>
              </div>

              {/* Notification Signup */}
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input 
                  type="email" 
                  placeholder="Enter your email for updates" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-white text-gray-900 placeholder-gray-500 border-none"
                  required 
                />
                <Button 
                  type="submit" 
                  disabled={mutation.isPending}
                  className="gradient-accent text-white hover:shadow-xl transition-all duration-300 font-semibold whitespace-nowrap px-8"
                >
                  <Bell className="mr-2" size={16} />
                  {mutation.isPending ? "Subscribing..." : "Notify Me"}
                </Button>
              </form>
            </div>
          </div>
        </section>

        {/* Upcoming Features */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">What's Coming</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Get a sneak peek at the innovative features we're developing to enhance your development experience
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {upcomingFeatures.map((feature, index) => (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-2">
                  <CardContent className="p-8 text-center">
                    <div className="bg-gradient-to-r from-accent-orange to-accent-yellow w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                      <feature.icon className="text-white" size={24} />
                    </div>
                    <div className="mb-4">
                      <span className="inline-block bg-primary-800 text-white text-xs font-semibold px-3 py-1 rounded-full">
                        {feature.status}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Wait Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Why Wait? Start Building Today</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                While we're working on these exciting new features, our current services are ready to help you build amazing mobile applications right now.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="gradient-accent text-white hover:shadow-xl transition-all duration-300 text-lg px-8 py-4">
                  <ArrowRight className="mr-2" size={20} />
                  Start Your Project
                </Button>
                <Button variant="outline" className="text-lg px-8 py-4">
                  View Current Services
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits of Early Access */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Early Access Benefits</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Subscribers get exclusive benefits when new features launch
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              <div className="text-center">
                <div className="bg-accent-orange w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="text-white" size={20} />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Priority Access</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Be among the first to use new features</p>
              </div>
              
              <div className="text-center">
                <div className="bg-accent-yellow w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="text-white" size={20} />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Beta Testing</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Help shape features with your feedback</p>
              </div>
              
              <div className="text-center">
                <div className="bg-primary-800 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Bell className="text-white" size={20} />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Exclusive Updates</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Get insider news and development progress</p>
              </div>
              
              <div className="text-center">
                <div className="bg-primary-700 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ArrowRight className="text-white" size={20} />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Special Pricing</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Early bird discounts on new features</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
