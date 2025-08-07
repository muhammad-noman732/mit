import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ExternalLink, Github, Play, X } from "lucide-react";

interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  category: string;
  demoUrl?: string;
  githubUrl?: string;
  videoUrl?: string;
  screenshots: string[];
  features: string[];
}

const portfolioItems: PortfolioItem[] = [
  {
    id: "1",
    title: "AI-Powered E-Commerce App",
    description: "A comprehensive mobile shopping platform with AI-driven product recommendations.",
    longDescription: "This e-commerce platform revolutionizes online shopping with AI-powered personalization, advanced search capabilities, and seamless checkout experience. Built with Flutter for cross-platform compatibility and integrated with machine learning algorithms for intelligent product recommendations.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    tags: ["Flutter", "AI/ML", "E-Commerce", "Firebase"],
    category: "Mobile App",
    screenshots: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
    ],
    features: ["AI Recommendations", "Secure Payments", "Real-time Chat", "Order Tracking", "Wishlist"]
  },
  {
    id: "2",
    title: "Smart Fitness Tracker",
    description: "A comprehensive fitness tracking app with personalized workout plans and AI coaching.",
    longDescription: "Transform your fitness journey with our smart tracking app that combines wearable technology with AI-powered insights. Features include personalized workout plans, nutrition tracking, progress analytics, and virtual coaching to help you achieve your fitness goals.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    tags: ["Flutter", "Health", "AI", "Wearables"],
    category: "Health",
    screenshots: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1434596922112-19c563067271?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
    ],
    features: ["Workout Plans", "Nutrition Tracking", "Progress Analytics", "Social Features", "Wearable Integration"]
  },
  {
    id: "3",
    title: "Financial Analytics Dashboard",
    description: "Powerful financial management app with AI-powered insights.",
    longDescription: "A sophisticated financial management platform offering AI-driven investment insights, automated budget tracking, and comprehensive analytics to help users make informed financial decisions.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    tags: ["Flutter", "FinTech", "Analytics", "Security"],
    category: "Finance",
    screenshots: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
    ],
    features: ["Investment Tracking", "Budget Analysis", "AI Insights", "Bank Integration", "Tax Planning"]
  }
];

const categories = ["All", ...Array.from(new Set(portfolioItems.map(item => item.category)))];

export function PortfolioGallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [selectedScreenshot, setSelectedScreenshot] = useState(0);

  const filteredItems = selectedCategory === "All" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory);

  const openModal = (item: PortfolioItem) => {
    setSelectedItem(item);
    setSelectedScreenshot(0);
  };

  const closeModal = () => {
    setSelectedItem(null);
    setSelectedScreenshot(0);
  };

  return (
    <>
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Portfolio Showcase
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg max-w-3xl mx-auto">
              Explore our featured projects and see how we've transformed ideas into successful mobile applications across various industries.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "bg-accent-orange hover:bg-orange-600" : ""}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Portfolio Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <Card 
                key={item.id} 
                className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-2 cursor-pointer"
                onClick={() => openModal(item)}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button className="bg-white text-black hover:bg-gray-100">
                      View Details
                    </Button>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="mb-3">
                    <Badge className="bg-accent-orange text-white">{item.category}</Badge>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.slice(0, 3).map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {item.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{item.tags.length - 3} more
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Modal Dialog */}
      <Dialog open={!!selectedItem} onOpenChange={() => closeModal()}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-white">
            {selectedItem?.title || "Portfolio Details"}
          </DialogTitle>
          <DialogDescription className="text-gray-600 dark:text-gray-300">
            {selectedItem?.description || "View project details and screenshots"}
          </DialogDescription>
          
          {selectedItem && (
            <div className="mt-6">
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <Badge className="bg-accent-orange text-white">
                    {selectedItem.category}
                  </Badge>
                </div>
              </div>

              {/* Screenshots */}
              <div className="mb-6">
                <div className="mb-4">
                  <img 
                    src={selectedItem.screenshots[selectedScreenshot]} 
                    alt={`${selectedItem.title} screenshot ${selectedScreenshot + 1}`}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
                <div className="flex gap-2 overflow-x-auto">
                  {selectedItem.screenshots.map((screenshot, index) => (
                    <img 
                      key={index}
                      src={screenshot}
                      alt={`Screenshot ${index + 1}`}
                      className={`w-20 h-20 object-cover rounded cursor-pointer transition-all ${
                        selectedScreenshot === index 
                          ? 'ring-2 ring-accent-orange' 
                          : 'opacity-70 hover:opacity-100'
                      }`}
                      onClick={() => setSelectedScreenshot(index)}
                    />
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  About This Project
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {selectedItem.longDescription}
                </p>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Key Features
                </h3>
                <div className="grid md:grid-cols-2 gap-2">
                  {selectedItem.features.map((feature, index) => (
                    <div key={index} className="flex items-center text-gray-600 dark:text-gray-300">
                      <div className="w-2 h-2 bg-accent-orange rounded-full mr-3"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedItem.tags.map((tag, index) => (
                    <Badge key={index} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                {selectedItem.demoUrl && (
                  <Button className="bg-accent-orange hover:bg-orange-600">
                    <ExternalLink className="mr-2" size={16} />
                    Live Demo
                  </Button>
                )}
                {selectedItem.githubUrl && (
                  <Button variant="outline">
                    <Github className="mr-2" size={16} />
                    View Code
                  </Button>
                )}
                {selectedItem.videoUrl && (
                  <Button variant="outline">
                    <Play className="mr-2" size={16} />
                    Watch Video
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}